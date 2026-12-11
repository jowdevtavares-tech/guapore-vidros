import {
  animate,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { hero, manifesto, statusBar } from '../data/site';
import { ArrowUpRight, Button } from './ui';

const CYCLE = 2600;

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

type Rect = { x: number; y: number; w: number; h: number };

/* -------------------------------------------------------------------------
   BLINDEX + GUAPORÉ — CINEMATIC SIGNATURE REVEAL
   No centro da viewport, o selo Blindex (300% do tamanho definitivo) divide o
   palco com a assinatura Guaporé empilhada em cima dele. Num único movimento
   contínuo as duas pousam juntas: o selo no slot reservado entre as palavras,
   a assinatura no logo do cabeçalho. Mesma curva usada na troca de palavras do
   título, para que a abertura pertença ao vocabulário de movimento do site.
   ------------------------------------------------------------------------- */

const INTRO_HOLD = 0.4;
const INTRO_FLIGHT = 1.42;
const INTRO_EASE = [0.72, 0, 0.18, 1] as const;
const REVEAL_EASE = [0.16, 1, 0.3, 1] as const;
/* o selo nasce em 300% do tamanho definitivo */
const INTRO_SCALE = 3;
/* a assinatura entra com 1,04x a largura do selo */
const INTRO_WORD_RATIO = 1.04;
/* e um respiro de 18% do lado do selo entre a assinatura e o topo dele */
const INTRO_WORD_GAP = 0.18;

type IntroPhase = 'running' | 'done';

type IntroPose = {
  x: number;
  y: number;
  w: number;
  h: number;
  scale: number;
  dx: number;
  dy: number;
};

const introAllowed = () => {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
  if (window.scrollY > 4) return false;
  const hash = window.location.hash;
  if (hash && hash !== '#top') return false;
  return true;
};

const poseOf = (target: DOMRect, scale: number, cx: number, cy: number): IntroPose | null => {
  if (!target.width || !target.height) return null;
  return {
    x: target.left,
    y: target.top,
    w: target.width,
    h: target.height,
    scale,
    dx: cx - (target.left + target.width / 2),
    dy: cy - (target.top + target.height / 2),
  };
};

/* pilha da abertura: assinatura em cima, selo embaixo, centrada no palco.
   300% é o alvo do selo; em telas baixas/estreitas o fator cede para a
   composição inteira caber na viewport. */
const readIntro = (slot: DOMRect, word: DOMRect, stage: DOMRect) => {
  if (!slot.width || !slot.height || !word.width || !word.height) return null;
  const aspect = word.height / word.width;
  const coef =
    INTRO_WORD_RATIO * slot.width * aspect + INTRO_WORD_GAP * slot.width + slot.height;
  const fit = Math.min(
    (stage.width * 0.9) / (INTRO_WORD_RATIO * slot.width),
    (stage.height * 0.86) / coef,
  );
  const scale = Math.max(1, Math.min(INTRO_SCALE, fit));

  const sealW = slot.width * scale;
  const sealH = slot.height * scale;
  const wordW = INTRO_WORD_RATIO * sealW;
  const wordH = wordW * aspect;
  const gap = INTRO_WORD_GAP * sealW;
  const stack = wordH + gap + sealH;

  const cx = stage.left + stage.width / 2;
  const top = stage.top + stage.height / 2 - stack / 2;

  const seal = poseOf(slot, scale, cx, top + wordH + gap + sealH / 2);
  const wordPose = poseOf(word, wordW / word.width, cx, top + wordH / 2);
  if (!seal || !wordPose) return null;
  return { seal, word: wordPose };
};

const applyPose = (el: HTMLElement, pose: IntroPose) => {
  el.style.left = `${pose.x}px`;
  el.style.top = `${pose.y}px`;
  el.style.width = `${pose.w}px`;
  el.style.height = `${pose.h}px`;
  el.style.transform = `translate3d(${pose.dx}px, ${pose.dy}px, 0) scale(${pose.scale})`;
  el.style.visibility = 'visible';
};

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLSpanElement>(null);
  const sizerRef = useRef<HTMLSpanElement>(null);
  const rotRef = useRef<HTMLSpanElement>(null);
  const prevWidth = useRef(0);
  const reduce = useReducedMotion();

  /* shared element da abertura */
  const frameRef = useRef<HTMLDivElement>(null);
  const introTileRef = useRef<HTMLDivElement>(null);
  const introImageRef = useRef<HTMLImageElement>(null);
  const introWordRef = useRef<HTMLDivElement>(null);
  const introWordImageRef = useRef<HTMLImageElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const leadRef = useRef<HTMLDivElement>(null);
  const promiseRef = useRef<HTMLDivElement>(null);
  const quickRef = useRef<HTMLDivElement>(null);

  const [intro, setIntro] = useState<IntroPhase>(() =>
    !reduce && introAllowed() ? 'running' : 'done',
  );

  const [rect, setRect] = useState<Rect | null>(null);
  const [viewport, setViewport] = useState({ w: 1440, h: 900 });
  const [wordIndex, setWordIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [rotWidth, setRotWidth] = useState<number | null>(null);

  /* medida do slot da imagem dentro do título */
  useLayoutEffect(() => {
    const measure = () => {
      const p = thumbRef.current;
      const s = stageRef.current;
      if (!p || !s) return;
      const pr = p.getBoundingClientRect();
      const sr = s.getBoundingClientRect();
      const next = {
        x: Math.round((pr.left - sr.left) * 10) / 10,
        y: Math.round((pr.top - sr.top) * 10) / 10,
        w: Math.round(pr.width * 10) / 10,
        h: Math.round(pr.height * 10) / 10,
      };
      setRect((prev) =>
        prev && prev.x === next.x && prev.y === next.y && prev.w === next.w && prev.h === next.h
          ? prev
          : next,
      );
      setViewport((prev) => {
        const w = window.innerWidth;
        const h = s.clientHeight || window.innerHeight;
        return prev.w === w && prev.h === h ? prev : { w, h };
      });
    };

    measure();

    // a fonte web pode carregar depois do primeiro render e mover o slot
    document.fonts?.ready.then(measure).catch(() => undefined);

    const ro = new ResizeObserver(measure);
    if (thumbRef.current) ro.observe(thumbRef.current);
    if (stageRef.current) ro.observe(stageRef.current);

    window.addEventListener('resize', measure);

    // varredura curta para pegar reflow tardio (fontes, quebras de linha)
    let raf = 0;
    const started = performance.now();
    const loop = () => {
      measure();
      if (performance.now() - started < 2500) raf = window.requestAnimationFrame(loop);
    };
    raf = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', measure);
      ro.disconnect();
    };
  }, []);

  /* abertura: a logo nasce grande no centro e pousa entre as palavras */
  useLayoutEffect(() => {
    if (intro !== 'running') return;

    const stage = stageRef.current;
    if (!stage) {
      setIntro('done');
      return;
    }

    const root = document.documentElement;
    const header = document.querySelector<HTMLElement>('.header');
    const controls: Array<{ stop: () => void; complete: () => void }> = [];
    const timers: number[] = [];
    let cancelled = false;
    let finished = false;
    let flightStarted = false;

    stage.dataset.intro = 'running';
    root.dataset.blindexIntro = 'running';
    /* o logo do cabeçalho é o destino da assinatura: fica escondido até o
       encaixe, senão apareceria duplicado durante o voo */
    root.dataset.logoFlight = 'running';
    header?.setAttribute('inert', '');
    stage.setAttribute('aria-busy', 'true');

    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        timers.push(window.setTimeout(resolve, ms));
      });

    let safety = 0;
    let cancelWait: (() => void) | null = null;
    const aborted = new Promise<void>((resolve) => {
      cancelWait = resolve;
    });

    function finish() {
      if (finished) return;
      finished = true;
      cancelled = true;
      cancelWait?.();
      controls.forEach((c) => {
        try {
          c.complete();
        } catch {
          /* animação já encerrada */
        }
      });
      controls.length = 0;
      timers.forEach((t) => window.clearTimeout(t));
      timers.length = 0;
      window.clearTimeout(safety);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      root.removeAttribute('data-blindex-intro');
      root.removeAttribute('data-logo-flight');
      if (stage) delete stage.dataset.intro;
      header?.removeAttribute('inert');
      stage?.removeAttribute('aria-busy');
      setIntro('done');
    }

    function onScroll() {
      if (window.scrollY > 2) finish();
    }
    function onResize() {
      if (flightStarted) finish();
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    safety = window.setTimeout(finish, 5000);

    /* posição inicial: os dois destinos já estão reservados no layout */
    const measureIntro = () => {
      const slotEl = thumbRef.current;
      const wordEl = document.querySelector<HTMLElement>('.header__logo');
      if (!slotEl || !wordEl) return null;
      const slotRect = slotEl.getBoundingClientRect();
      const frameRect = frameRef.current?.getBoundingClientRect();
      /* o frame é a logo real: usá-lo dá encaixe exato. Se ainda não estiver
         medido (0x0), o slot do título é a reserva equivalente. */
      const sealRect = frameRect && frameRect.width > 0 ? frameRect : slotRect;
      return readIntro(sealRect, wordEl.getBoundingClientRect(), stage.getBoundingClientRect());
    };

    const placeIntro = () => {
      const sealTileEl = introTileRef.current;
      const wordTileEl = introWordRef.current;
      if (!sealTileEl || !wordTileEl) return null;
      const poses = measureIntro();
      if (!poses) return null;
      applyPose(sealTileEl, poses.seal);
      applyPose(wordTileEl, poses.word);
      return poses;
    };

    placeIntro();
    /* o hold de 400ms conta a partir do primeiro frame em que a logo aparece,
       não a partir do fim da espera por fontes/imagem */
    const shownAt = performance.now();

    const start = async () => {
      const fonts =
        typeof document !== 'undefined' && document.fonts
          ? document.fonts.ready.catch(() => undefined)
          : Promise.resolve();
      const logo = introImageRef.current;
      const image = logo?.decode
        ? logo.decode().then(() => true).catch(() => false)
        : Promise.resolve(true);
      const wordLogo = introWordImageRef.current;
      const wordImage = wordLogo?.decode
        ? wordLogo.decode().then(() => true).catch(() => false)
        : Promise.resolve(true);
      /* se fontes/imagens não chegarem a tempo, a abertura é cancelada em vez
         de pousar num alvo que ainda vai reflowar; a interface aparece direta */
      const ready = await Promise.race([
        Promise.all([fonts, image, wordImage]).then(
          ([, imageOk, wordOk]) => imageOk === true && wordOk === true,
        ),
        wait(1500).then(() => false),
        aborted.then(() => false),
      ]);
      if (cancelled) return;
      if (!ready) {
        finish();
        return;
      }
      if (window.scrollY > 2) {
        finish();
        return;
      }

      const sealTileEl = introTileRef.current;
      const wordTileEl = introWordRef.current;
      if (!sealTileEl || !wordTileEl) {
        finish();
        return;
      }

      /* espera o reflow das fontes chegar ao DOM antes de medir o destino */
      await new Promise<void>((resolve) => window.requestAnimationFrame(() => resolve()));
      await new Promise<void>((resolve) => window.requestAnimationFrame(() => resolve()));
      if (cancelled) return;

      const poses = measureIntro();
      if (!poses) {
        finish();
        return;
      }

      applyPose(sealTileEl, poses.seal);
      applyPose(wordTileEl, poses.word);
      void sealTileEl.offsetWidth;
      flightStarted = true;

      const held = performance.now() - shownAt;
      const hold = Math.max(0, INTRO_HOLD * 1000 - held) / 1000;

      /* as duas logos saem no mesmo beat e pousam juntas: cada uma no seu lugar */
      const flight = animate(
        sealTileEl,
        {
          x: [poses.seal.dx, 0],
          y: [poses.seal.dy, 0],
          scale: [poses.seal.scale, 1],
        },
        {
          duration: INTRO_FLIGHT,
          delay: hold,
          ease: INTRO_EASE,
        },
      );
      controls.push(flight);

      const wordFlight = animate(
        wordTileEl,
        {
          x: [poses.word.dx, 0],
          y: [poses.word.dy, 0],
          scale: [poses.word.scale, 1],
        },
        {
          duration: INTRO_FLIGHT,
          delay: hold,
          ease: INTRO_EASE,
        },
      );
      controls.push(wordFlight);

      /* o cabeçalho entra junto do movimento, sem competir com a logo */
      timers.push(
        window.setTimeout(() => {
          root.removeAttribute('data-blindex-intro');
          header?.removeAttribute('inert');
        }, hold * 1000 + 50),
      );

      const reveal = (
        el: HTMLElement | null,
        opts: { y?: number; duration: number; delay: number },
      ) => {
        if (!el) return;
        const timeline = animate(
          el,
          opts.y === undefined
            ? { opacity: [0, 1] }
            : { opacity: [0, 1], y: [opts.y, 0] },
          { duration: opts.duration, delay: hold + opts.delay, ease: REVEAL_EASE },
        );
        controls.push(timeline);
      };

      reveal(statusRef.current, { y: 8, duration: 0.55, delay: 0.1 });
      reveal(headRef.current, { duration: 0.95, delay: 0.16 });
      reveal(leadRef.current, { y: 18, duration: 0.8, delay: 0.28 });
      reveal(promiseRef.current, { y: 18, duration: 0.8, delay: 0.38 });
      reveal(quickRef.current, { y: 18, duration: 0.8, delay: 0.44 });

      /* o encaixe acontece quando as duas chegam; o header aparece exatamente
         com a assinatura já no lugar (sem logo duplicado no voo) */
      Promise.allSettled([flight, wordFlight]).then(() => {
        if (cancelled) return;
        window.requestAnimationFrame(() => {
          if (!cancelled) finish();
        });
      });
    };

    start().catch(() => finish());

    return () => {
      cancelled = true;
      cancelWait?.();
      timers.forEach((t) => window.clearTimeout(t));
      window.clearTimeout(safety);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      controls.forEach((c) => {
        try {
          c.stop();
        } catch {
          /* já encerrada */
        }
      });
      root.removeAttribute('data-blindex-intro');
      root.removeAttribute('data-logo-flight');
      if (stage) delete stage.dataset.intro;
      header?.removeAttribute('inert');
      stage?.removeAttribute('aria-busy');
    };
  }, [intro]);

  /* largura da palavra ativa (transição suave no CSS) */
  useLayoutEffect(() => {
    const rot = rotRef.current;
    const sizer = sizerRef.current;
    if (!rot || !sizer) return;

    const measure = () => {
      const cs = getComputedStyle(rot);
      const pad = parseFloat(cs.paddingLeft || '0') + parseFloat(cs.paddingRight || '0');
      // folga de 1px para não cortar a última letra em telas com escala fracionária
      const next = Math.ceil(sizer.getBoundingClientRect().width + pad + 1);

      // crescer nunca pode cortar: aplica a nova largura sem transição
      if (next > prevWidth.current) {
        rot.dataset.instant = 'true';
        setRotWidth(next);
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            delete rot.dataset.instant;
          });
        });
      } else {
        setRotWidth(next);
      }
      prevWidth.current = next;
    };

    measure();
    // a fonte pode carregar depois do primeiro render
    const ro = new ResizeObserver(measure);
    ro.observe(sizer);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [wordIndex]);

  /* rotação da palavra do título */
  useEffect(() => {
    const id = window.setInterval(() => {
      setWordIndex((i) => {
        setPrevIndex(i);
        return (i + 1) % hero.words.length;
      });
    }, CYCLE);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (prevIndex === null) return;
    const t = window.setTimeout(() => {
      // volta a palavra que saiu para fora da máscara sem animar de novo
      const rot = rotRef.current;
      if (rot) {
        rot.dataset.snap = 'true';
        setPrevIndex(null);
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            delete rot.dataset.snap;
          });
        });
      } else {
        setPrevIndex(null);
      }
    }, 960);
    return () => window.clearTimeout(t);
  }, [prevIndex]);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end end'],
  });

  const grow = useTransform(scrollYProgress, [0.03, 0.55], [0, 1], { clamp: true });

  const frameX = useTransform(grow, (g) => (rect ? lerp(rect.x, 0, g) : 0));
  const frameY = useTransform(grow, (g) => (rect ? lerp(rect.y, 0, g) : 0));
  const frameW = useTransform(grow, (g) => (rect ? lerp(rect.w, viewport.w, g) : 0));
  const frameH = useTransform(grow, (g) => (rect ? lerp(rect.h, viewport.h, g) : 0));

  const contentOpacity = useTransform(scrollYProgress, [0.01, 0.24], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.24], [0, -48]);
  const rowOneY = useTransform(scrollYProgress, [0, 0.32], [0, -140]);
  const leftX = useTransform(scrollYProgress, [0.02, 0.32], [0, -520]);
  const rightX = useTransform(scrollYProgress, [0.02, 0.32], [0, 520]);

  const shadeOpacity = useTransform(scrollYProgress, [0.42, 0.6], [0, 1]);
  const imageScale = useTransform(scrollYProgress, [0, 0.55, 1], [1.1, 1.03, 1.12]);

  /* a marca aparece parada e dá lugar à foto da fachada quando o quadro abre */
  const logoOpacity = useTransform(grow, [0.08, 0.34], [1, 0], { clamp: true });
  const photoOpacity = useTransform(grow, [0.08, 0.34], [0, 1], { clamp: true });

  const manOpacity = useTransform(scrollYProgress, [0.55, 0.7], [0, 1]);
  const manY = useTransform(scrollYProgress, [0.55, 0.75], [30, 0]);
  const manScale = useTransform(scrollYProgress, [0.9, 1], [1, 0.97]);

  /* evita que conteúdo invisível capture cliques */
  const [contentLive, setContentLive] = useState(true);
  const [manifestoLive, setManifestoLive] = useState(false);
  useMotionValueEvent(contentOpacity, 'change', (v) => setContentLive(v > 0.35));
  useMotionValueEvent(manOpacity, 'change', (v) => setManifestoLive(v > 0.35));

  return (
    <section className="hero" id="top" ref={heroRef} aria-label="Apresentação">
      <div className="hero__stage" ref={stageRef}>
        {/* clones do shared element: nascem empilhados no centro (assinatura
            Guaporé em cima, selo Blindex embaixo) e pousam cada um no seu
            lugar — o selo no slot do título, a assinatura no cabeçalho */}
        {intro === 'running' && (
          <>
            <div className="hero__intro" ref={introWordRef} aria-hidden="true">
              <img
                ref={introWordImageRef}
                src="/img/logo-dark.png"
                alt=""
                width={1200}
                height={354}
                draggable={false}
              />
            </div>
            <div className="hero__intro" ref={introTileRef} aria-hidden="true">
              <img
                ref={introImageRef}
                src="/img/blindex-logo.webp"
                alt=""
                width={800}
                height={800}
                draggable={false}
              />
            </div>
          </>
        )}

        {/* imagem que expande até virar o fundo do site */}
        <motion.div
          className="hero__frame"
          ref={frameRef}
          style={{ x: frameX, y: frameY, width: frameW, height: frameH }}
          aria-hidden="true"
        >
          <motion.img
            className="hero__frame-photo"
            src="/img/fachada.webp"
            alt=""
            style={{ scale: imageScale, opacity: photoOpacity }}
          />
          <motion.img
            className="hero__frame-logo"
            src="/img/blindex-logo.webp"
            alt=""
            style={{ opacity: logoOpacity }}
          />
          <motion.div className="hero__frame-shade" style={{ opacity: shadeOpacity }} />
        </motion.div>

        {/* conteúdo de abertura */}
        <motion.div
          className="hero__content"
          style={{ opacity: contentOpacity, y: reduce ? 0 : contentY }}
          data-live={contentLive}
          inert={!contentLive || intro === 'running'}
          aria-hidden={!contentLive || intro === 'running'}
        >
          <div className="hero__status" ref={statusRef}>
            {statusBar.map((item, i) => (
              <span className="hero__status-item" key={item}>
                {i === 0 && <span className="dot" aria-hidden="true" />}
                {item}
              </span>
            ))}
          </div>

          <div className="hero__head" ref={headRef}>
            <h1 className="hero__title">
              <motion.span
                className="hero__row"
                style={{ y: reduce ? 0 : rowOneY }}
              >
                <span
                  className="hero__rot"
                  ref={rotRef}
                  style={rotWidth ? { width: `${rotWidth}px` } : undefined}
                >
                  <span className="hero__rot-sizer" ref={sizerRef} aria-hidden="true">
                    {hero.words[wordIndex]}
                  </span>
                  {hero.words.map((w, i) => (
                    <span
                      key={w}
                      className="hero__word"
                      data-on={i === wordIndex}
                      data-out={i === prevIndex}
                      aria-hidden={i !== wordIndex}
                    >
                      {w}
                    </span>
                  ))}
                </span>
                <span className="hero__comma">,</span>
              </motion.span>

              <span className="hero__row hero__row--2">
                <motion.span className="hero__w" style={{ x: reduce ? 0 : leftX }}>
                  {hero.line2Left}
                </motion.span>
                <span className="hero__thumb" ref={thumbRef} aria-hidden="true" />
                <motion.span className="hero__w" style={{ x: reduce ? 0 : rightX }}>
                  {hero.line2Right}
                </motion.span>
              </span>
            </h1>
          </div>

          <div className="hero__bottom">
            <div className="hero__lead" ref={leadRef}>
              <p className="hero__paragraph">{hero.paragraph}</p>
              <div className="hero__actions">
                <Button href="#orcamento">{hero.primaryCta}</Button>
                <Button href="#projetos" variant="ghost">
                  {hero.secondaryCta}
                </Button>
              </div>
            </div>

            <div className="hero__promise" ref={promiseRef}>
              <div className="hero__promise-value t-stat">
                {hero.promise.value}
                <span className="hero__promise-unit">{hero.promise.unit}</span>
              </div>
              <p className="hero__promise-caption">{hero.promise.caption}</p>
              <p className="hero__promise-note">{hero.promise.note}</p>
            </div>

            <div className="hero__quick" ref={quickRef}>
              <div className="hero__quick-head">
                <p className="t-eyebrow">{hero.quickstart.title}</p>
                <p className="t-eyebrow hero__quick-step">{hero.quickstart.step}</p>
              </div>
              <div className="hero__quick-options">
                {hero.quickstart.options.map((opt) => (
                  <a className="chip" href="#orcamento" key={opt}>
                    {opt}
                  </a>
                ))}
              </div>
              <a className="hero__quick-cta" href="#orcamento">
                <span>{hero.quickstart.cta}</span>
                <span className="hero__quick-arrow">
                  <ArrowUpRight />
                </span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* manifesto sobre o fundo expandido */}
        <motion.div
          className="manifesto"
          style={{ opacity: manOpacity, y: reduce ? 0 : manY, scale: reduce ? 1 : manScale }}
          data-live={manifestoLive}
          inert={!manifestoLive}
          aria-hidden={!manifestoLive}
        >
          <p className="manifesto__eyebrow">{manifesto.eyebrow}</p>
          <h2 className="manifesto__title">
            <span>{manifesto.title[0]}</span>
            <span>{manifesto.title[1]}</span>
          </h2>
          <div className="manifesto__actions">
            <Button href="#orcamento">{manifesto.cta}</Button>
            <Button href="#processo" variant="ghost">
              {manifesto.cta2}
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
