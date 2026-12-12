# Portfólio 3D – Arthur do Nascimento Soares

React + TypeScript + Tailwind CSS + Three.js (`@react-three/fiber` e `@react-three/drei`), em Vite.

## Rodar localmente

Requer Node.js 18 ou superior.

```bash
npm install
npm run dev      # abre em http://localhost:5173
npm run build    # gera a pasta dist/
npm run preview  # testa o build
```

## Estrutura

```
index.html
package.json · vite.config.ts · tsconfig.json
tailwind.config.js · postcss.config.js
src/
  main.tsx              entrada da aplicação
  index.css             Tailwind e variáveis de tema (claro/escuro)
  App.tsx               estado (idioma, seção, tema, modo 3D/simples), menu e modal
  data.ts               TODO o conteúdo (textos PT/EN, competências, projetos)
  components/
    Scene.tsx           cena 3D fixa ao fundo, 5 estações; a câmera acompanha a rolagem
    Sections.tsx        Home, Sobre (com números), Competências (filtros), Projetos (por grupo), Contato e rodapé
    ProjectModal.tsx    painel de detalhes de cada projeto
```

## Como editar

- Textos, projetos e links: `src/data.ts`.
- Currículo: coloque o PDF em `public/curriculo.pdf`. Os botões "Baixar currículo" aparecem sozinhos quando o arquivo existe.
- Publicar: `npm run build` e envie a pasta `dist/` para Vercel, Netlify ou GitHub Pages.

## Acessibilidade e desempenho

- A cena 3D é carregada sob demanda (`React.lazy`).
- Sem WebGL, ou pelo botão "Modo simples", o site vira uma lista simples.
- `prefers-reduced-motion` desliga rotação, flutuação e estrelas.
- Mobile First, foco visível e tema escuro (padrão) ou claro, pelo botão da lua/sol.
