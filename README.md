# MONSTER ENERGY

Um tributo visual não oficial à linha Monster Energy — 16 sabores, suas cores, suas estatísticas e suas descrições, renderizados inteiramente em SVG (sem nenhuma imagem externa) num site React com estética brutalista/industrial.

> **Aviso:** projeto pessoal de estudo. Não tem vínculo com a Monster Beverage Corporation. Todas as marcas mencionadas pertencem aos seus respectivos donos.

---

## Stack

| Camada      | Ferramenta                              |
| ----------- | --------------------------------------- |
| Build       | [Vite 5](https://vitejs.dev)            |
| UI          | [React 18](https://react.dev) + TypeScript |
| Estilo      | [Tailwind CSS 3](https://tailwindcss.com) |
| Animação    | [Framer Motion 11](https://www.framer.com/motion) |
| Tipografia  | Anton · JetBrains Mono · Manrope (Google Fonts) |

Zero imagens externas — toda a arte das latas é gerada via SVG a partir dos dados de cada sabor.

---

## Rodando localmente

Pré-requisitos: **Node 18+** e **npm** (ou pnpm/yarn — fique à vontade).

```bash
# instalar dependências
npm install

# servidor de desenvolvimento (http://localhost:5173)
npm run dev

# build de produção em dist/
npm run build

# preview do build
npm run preview
```

---

## Features

- **16 sabores** com cores, descrições, taglines e estatísticas (cafeína, taurina, açúcar, calorias) calibradas pra ficar fiéis às latas reais.
- **Latas SVG data-driven** — cada lata é construída a partir do registro do sabor, então mudar uma cor ou nome reflete na lata instantaneamente. Texto interno protegido por `clipPath` para nunca vazar fora da silhueta.
- **i18n EN-US / PT-BR** com persistência em `localStorage` e detecção inicial via `navigator.language`. Todo o texto da UI e os dados dos sabores estão localizados.
- **Loader animado** desenhando a garra com `stroke-dashoffset`.
- **Cursor customizado** com dois springs (dot + outline) que aumentam em elementos interativos.
- **Hero com parallax** dirigido por `useScroll`, gradiente radial seguindo o mouse via `useMotionTemplate`, e glitch animado no título.
- **Stats contadores** que animam de 0 ao valor final usando `useMotionValue` + `animate`.
- **Grade filtrável** com transições `AnimatePresence` por categoria (Original / Ultra / Juice / Java).
- **Modal de detalhe** com barras de estatística animadas, lata flutuante e shared-layout transitions.
- **Marquees** invertidas em duas linhas com tipografia massiva (Anton).

---

## Estrutura do projeto

```
src/
├── App.tsx                    # composição da página (Loader → Nav → secções → Footer)
├── main.tsx                   # bootstrap do React
├── index.css                  # base do Tailwind + utilitários customizados (grain, grid-pattern, scanlines)
├── types.ts                   # tipos compartilhados (Monster, Category)
│
├── components/
│   ├── ClawLogo.tsx           # SVG da garra (M de Monster)
│   ├── MonsterCan.tsx         # SVG completo da lata (data-driven)
│   ├── Loader.tsx             # tela de boot com claw desenhando
│   ├── Cursor.tsx             # cursor customizado dual-spring
│   ├── Nav.tsx                # navegação fixa, com toggle de idioma
│   ├── LanguageToggle.tsx     # botão EN/PT com pill venom animada
│   ├── Hero.tsx               # primeira fold com parallax + headline glitch
│   ├── Manifesto.tsx          # secção "O Código" + stats animadas
│   ├── Lineup.tsx             # grade filtrável de 16 sabores
│   ├── MonsterDetail.tsx      # modal de detalhe de um sabor
│   ├── Marquee.tsx            # tape scrolling invertido
│   └── Footer.tsx             # rodapé com colunas + manifesto
│
├── data/
│   └── monsters.ts            # array com os 16 sabores (cores, taglines, descrições, stats)
│
└── i18n/
    ├── translations.ts        # dicionários EN + PT (chaves type-safe)
    └── LanguageContext.tsx    # Provider, hook useLanguage(), helpers t() e tl()

public/
└── claw.svg                   # favicon (mesma garra)
```

---

## Adicionando um sabor novo

Tudo está em [`src/data/monsters.ts`](src/data/monsters.ts). Adicione um objeto novo ao array `monsters`:

```ts
{
  id: 'ultra-fantasma',
  name: 'Ultra Fantasma',
  category: 'ULTRA',
  tagline: {
    en: 'Tagline em inglês.',
    pt: 'Tagline em português.',
  },
  description: {
    en: 'Descrição longa em inglês.',
    pt: 'Descrição longa em português.',
  },
  flavor: { en: 'Mystery', pt: 'Mistério' },
  primaryColor: '#1a1a1a',     // cor dominante da lata
  secondaryColor: '#3a3a3a',   // tom mais claro no centro
  accentColor: '#ffffff',      // cor da garra impressa
  textColor: '#ffffff',        // cor do wordmark "MONSTER"
  caffeine: 150,
  sugar: 0,
  calories: 10,
  taurine: 1000,
  year: 2026,
},
```

A grade, o filtro de categoria e o modal pegam o novo sabor automaticamente — não precisa tocar em nenhum outro arquivo.

---

## Adicionando um idioma novo

1. Em [`src/i18n/translations.ts`](src/i18n/translations.ts), adicione o código do idioma ao tipo `Lang` (por exemplo `'es'`) e crie um novo dicionário `es` com as mesmas chaves do `en` — o TypeScript vai reclamar se faltar alguma.
2. Em [`src/data/monsters.ts`](src/data/monsters.ts), adicione o novo idioma a cada `tagline`, `description` e `flavor` dos 16 sabores.
3. Em [`src/components/LanguageToggle.tsx`](src/components/LanguageToggle.tsx), inclua o novo código no array `OPTIONS`.

---

## Notas de performance

O modal de detalhe foi cuidado pra rodar em 60fps:

- Sem `backdrop-filter` no overlay (custaria um repaint do Hero por trás a cada frame).
- A sombra da lata flutuante é um *blob estático* atrás dela em vez de `filter: drop-shadow()` — assim só a translação roda no compositor.
- Cursor usa `scale` em vez de `width/height` para evitar layout thrash.
- O handler de `pointermove` do Hero faz `return` cedo quando o modal trava o scroll do body, parando o repaint do gradiente radial enquanto o Hero está fora da tela.

---

## Scripts

| Comando            | O que faz                              |
| ------------------ | -------------------------------------- |
| `npm run dev`      | servidor de dev com HMR                |
| `npm run build`    | build de produção (TS check + bundle)  |
| `npm run preview`  | serve o `dist/` localmente             |

---

## Licença

Código sob MIT. As marcas, logos e identidade visual da Monster Energy continuam sendo propriedade da Monster Beverage Corporation — este projeto é uma homenagem visual sem vínculo comercial nem distribuição.
