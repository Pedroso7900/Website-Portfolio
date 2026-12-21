# Gabriel Pedroso · Portfólio

Portfólio bilíngue de desenvolvimento de software, com foco em back-end, automação e interfaces para simplificar rotinas. Cada projeto tem uma descrição e um link para o código. A linha do tempo conecta experiências, estudos e projetos.

## Rodar no Windows

Instale Git e Node.js 22.12 ou superior. No terminal do VS Code, execute

```powershell
git clone https://github.com/Pedroso7900/Website-Portfolio.git
cd Website-Portfolio
npm ci
npm run dev
```

Abra o endereço local indicado pelo Vite. Para validar o TypeScript e gerar a versão final, execute `npm run build`. O arquivo `dist/index.html` inclui os recursos da página e pode ser aberto diretamente. Edite os arquivos em `src`, pois o build recria a pasta `dist`.

## Atualizar o currículo

Substitua `src/assets/curriculo.pdf` pelo PDF definitivo, mantendo o nome. Os botões do cartão e do rodapé usam o mesmo arquivo nos dois idiomas. O build incorpora o PDF ao HTML. Para atualizar o site publicado, gere e publique o novo build. O arquivo atual é provisório.

## Guia de edição

| Arquivo | O que alterar |
| --- | --- |
| `src/main.tsx` | Apresentação, contato, navegação e montagem da página |
| `src/data/timeline.ts` | Datas, textos, fotos e vínculos da trajetória |
| `src/data/projects.ts` | Projetos e descrições nos dois idiomas |
| `src/assets/gabriel.png` | Retrato provisório em proporção 4:5 |
| `src/components/Timeline.tsx` | Cartões de dupla face e capas geométricas |
| `src/components/Greeting.tsx` | Sequência de digitação e correção |
| `src/components/bits/` | Componentes do React Bits e seus estilos |
| `src/styles/site.css` | Layout responsivo, cores e animações |

A função `t("Português", "English")` escolhe o texto conforme a preferência salva no navegador. O idioma inicial é português.

### Adicionar um projeto

Em `getProjects`, duplique um item dentro da lista. Mantenha a ordem dos campos abaixo. O segundo campo deve corresponder exatamente ao nome do repositório em Pedroso7900.

```ts
[
  "Meu projeto",
  "nome-do-repositorio",
  "Python · SQL",
  t("Descrição curta", "Short description"),
  t("Problema e solução", "Problem and solution")
],
```

### Registrar uma experiência

Os anos de 2022 a 2025 são ilustrativos. Os cartões aparecem na ordem escrita em `timeline.ts`. Substitua as datas e os textos de exemplo antes de divulgar o site. Use `work`, `study`, `course` ou `project`. Para incluir uma imagem, salve-a em `src/assets` e importe-a no início do arquivo com `import foto from "../assets/equipe.jpg"`. Depois acrescente um objeto à lista.

```ts
{
  date: "2025",
  type: "work",
  title: "Nome da empresa",
  text: t("Meu papel", "My role"),
  challenge: t("O desafio", "The challenge"),
  solution: t("O resultado", "The outcome"),
  image: foto,
  project: "nome-do-repositorio"
},
```

Os quatro últimos campos são opcionais. Sem `image`, o cartão exibe uma ilustração geométrica da categoria. Clique, arraste ou use Enter para virar o cartão. O arquivo `src/styles/timeline.css` controla a linha central e a disposição no celular. O campo `project` gera os links para o cartão e o GitHub quando corresponde ao segundo campo de um projeto cadastrado. Use apenas informações e materiais autorizados para divulgação.

## Ferramentas e desenvolvimento

- React 19 e TypeScript organizam componentes, eventos e conteúdo. Vite e vite-plugin-singlefile geram o HTML.
- CSS convencional, sem Tailwind. Geist Variable, Lucide React e flag-icons fornecem tipografia, ícones e bandeiras.
- [React Bits](https://reactbits.dev/) fornece Silk, Profile Card, Flip Card (com Motion) e Gradient ASCII. O cartão recebeu ajustes na moldura, no reflexo e no rodapé. Consulte [a licença dos componentes](ReactBits-LICENSE).
- [Lenis](https://lenis.darkroom.engineering/) suaviza a roda do mouse e a navegação por âncoras. O toque permanece nativo. A preferência por movimento reduzido desativa a suavização, a digitação e o fundo ASCII.
- O Codex atuou como agente de desenvolvimento na implementação, adaptação dos componentes, organização do código e testes no Chromium, com direção visual de Gabriel Pedroso. O retrato provisório foi recriado com IA a partir da referência enviada.

## Verificação manual

Teste os dois idiomas, a navegação por teclado, os cartões de projetos e o retorno da trajetória ao BetterMacro. Confira o menu compacto no celular e a rolagem com movimento reduzido.
