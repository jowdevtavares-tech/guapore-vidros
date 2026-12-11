# Guaporé Vidros — site

Recriação do layout de referência (Framer “Framework”) com a identidade da Guaporé Vidros:
paleta `#ECFAFE · #77DAF8 · #12BCF2 · #065B74 · #021E27`, logo da marca e a foto da fachada
como fundo do site.

O azul da interface é o token `--cyan: #12BCF2 · rgb(18, 188, 242)` em `src/styles/base.css`.
**A logo acompanha essa cor**: o azul dos arquivos `public/img/logo-dark.png` e `logo-light.png`
foi recolorido de `#00A6F6` para `#12BCF2`, alterando só o canal de cor dos pixels azuis —
o alpha (antialiasing), o preto e o branco ficaram byte a byte iguais. Os arquivos originais
estão preservados em `brand/original/`; para regerar, rode o recolor a partir deles.

## Stack

- **Vite + React 19 + TypeScript**
- **Motion** (`motion/react`) para as animações e efeitos de scroll
- CSS artesanal com tokens em `src/styles/base.css` (sem framework de utilitários)
- Fontes: **Manrope** (display) e **Inter** (texto), via Google Fonts

## Rodando

```bash
npm install
npm run dev      # http://127.0.0.1:5173
npm run build    # gera dist/
npm run preview  # serve o dist/
```

## Onde mexer

| O que | Arquivo |
| --- | --- |
| **Todo o texto do site** | `src/data/site.ts` |
| Cores, fontes, tipografia, espaçamentos | `src/styles/base.css` (`:root`) |
| Logo (fundo claro / escuro) | `public/img/logo-dark.png`, `logo-light.png` |
| Foto de fundo do site | `public/img/fachada.webp` |
| Fotos de serviços e projetos | `public/img/photos/*.webp` |
| Favicon | `public/img/favicon.png` |

As duas versões do logo saem do mesmo desenho: `logo-dark.png` (símbolo e “GUAPORÉ” em
ciano, “VIDROS” em preto) para fundos claros e `logo-light.png` (o preto vira branco) para o
rodapé e o menu sobre o navy.

### Ajustar a abertura

Os números da abertura ficam no topo de `src/components/Hero.tsx`:

| Constante | O que faz |
| --- | --- |
| `INTRO_HOLD` / `INTRO_FLIGHT` | pausa antes de partir e duração do voo (segundos) |
| `INTRO_SCALE` | tamanho do selo Blindex no impacto (300% do tamanho definitivo) |
| `INTRO_WORD_RATIO` | largura da assinatura Guaporé em relação ao selo |
| `INTRO_WORD_GAP` | respiro entre a assinatura e o topo do selo |

### Trocar antes de publicar

1. **WhatsApp** — em `src/data/site.ts`, `contact.whatsapp`: número no formato internacional,
   só dígitos (ex.: `5545999990000`). Todos os botões de WhatsApp usam esse valor.
2. **E-mail, endereço e horário** — `contact.email`, `contact.addressLines`, `contact.hours`.
3. **Selo Blindex** — a abertura usa a marca **Blindex** (`hero.line2Left/line2Right` e o selo
   em `public/img/blindex-logo.webp`). "Blindex" é marca registrada da Saint-Gobain: mantenha
   apenas se a Guaporé realmente trabalha com vidro Blindex original.
4. **Depoimentos** — `testimonials`. Os três atuais são **ilustrativos** (o layout precisa de
   conteúdo); substitua pelos relatos reais de clientes.
5. **Números da empresa** — `stats` (anos, obras, profissionais, setores). Ajuste para os
   números reais.
6. **Projetos** — `projects` (título, cidade, ano, área, sistema e foto).
7. **Fotos** — troque os arquivos em `public/img/photos/` mantendo os nomes, ou atualize os
   caminhos em `site.ts`.

## Seções e efeitos

A seção **Serviços** saiu do site (nem menu, nem página): o componente `src/components/Services.tsx`,
o CSS `src/styles/services.css` e os dados `services`/`servicesIntro` continuam no repositório
como referência, mas nada os importa hoje.

| Seção | Efeito |
| --- | --- |
| Abertura | assinatura Guaporé sobre o selo Blindex no centro da tela; as duas partem juntas e pousam cada uma no seu lugar (assinatura no logo do cabeçalho, selo no slot do título). Depois disso o selo abre e vira a foto da fachada como fundo do site conforme o scroll; a palavra do título troca a cada 2,6 s (subida mascarada + underline desenhado); as palavras da 2ª linha se afastam. O quadro da abertura está em `docs/abertura-guapore-blindex.png` |
| Manifesto | aparece sobre o fundo expandido, com leve subida |
| Números | contagem animada quando entra na tela |
| Projetos | trilho horizontal preso ao scroll vertical, com filtro por categoria e barra de progresso |
| Como funciona | revelação dos passos em sequência |
| Depoimentos | troca do relato ao clicar no autor |
| Orçamento | formulário em 5 etapas com barra de progresso, validação e comprovante |
| Dúvidas | acordeão |
| Rodapé | tipografia gigante cortada na base |

O cabeçalho esconde ao descer e reaparece ao subir. Há uma barra de progresso de leitura
no topo. Tudo respeita `prefers-reduced-motion`: as animações são desligadas e o conteúdo
continua visível.

## Acessibilidade

- Navegação completa por teclado, foco visível, acordeões com `aria-expanded`/`aria-controls`
- Contraste de texto revisado nos fundos claros e escuros
- Conteúdo invisível do hero sai da árvore de acessibilidade e do fluxo de cliques (`inert`)
- Campos do formulário com rótulo e `autoComplete`

## Publicar

É um site estático: qualquer hospedagem de arquivos serve.

```bash
npm run build   # dist/
```

Na Vercel: importe o repositório, framework **Vite**, build `npm run build`, saída `dist`.
