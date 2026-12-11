# Regenera a logo a partir do original (azul da interface: #12BCF2)

Os arquivos em `brand/original/` são as logos originais, intactas.
Para recolorir de novo (ou a partir de um novo original):

```bash
python brand/recolor.py     # roda da raiz do repositório
```

O script copia `brand/original/logo-dark.png` e `logo-light.png` para `public/img/`,
troca para `#12BCF2 · rgb(18, 188, 242)` apenas os pixels com croma azul e preserva
alpha, preto e branco byte a byte.
