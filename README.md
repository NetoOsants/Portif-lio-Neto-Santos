# Neto Santos · Portfólio em React

[Visitar o portfólio na Vercel](https://portfolio-neto-santos.vercel.app/)

Estudo Engenharia de Software no CEUMA. Fiz o front-end do Transágua SGOC e do Adequa LGPD. No Transágua, mostro como o formulário do diário pede uma justificativa quando a produção fica abaixo da meta. No Adequa, mostro como as abas dividem o cadastro de processos por assunto. Cada projeto alterna entre uma galeria e uma demonstração. Dá para deslizar entre as capturas, ampliar os detalhes e voltar à mesma tela depois de testar a interface.

## Páginas e escopo

- [Projetos](https://portfolio-neto-santos.vercel.app/) abre com três formas programadas em Canvas. As setas transformam o nó de trevo em infinito ou órbita. O desenho acompanha o ponteiro e a rolagem. A preferência de movimento reduzido mantém a troca de formas instantânea. Em [Testar o diário de obra](https://portfolio-neto-santos.vercel.app/#diario-demo), dá para simular o registro da equipe do Transágua. O estudo do Adequa inclui um [cadastro de exemplo](https://portfolio-neto-santos.vercel.app/#adequa-demo) com abas navegáveis. As capturas originais aparecem nas galerias dos dois projetos.
- [Sobre mim](https://portfolio-neto-santos.vercel.app/sobre) apresenta minha formação e duas decisões de interface. Os links abrem o diário e o cadastro diretamente nos projetos.
- [GitHub](https://portfolio-neto-santos.vercel.app/github) permite variar a quantidade de pontos da curva que desenha o nó da abertura. A lista abaixo mostra até seis repositórios recentes com nome e descrição. Se a API falhar, uma seleção local de links continua disponível até o visitante repetir a consulta.

A página inicial e o perfil compartilham a faixa de tecnologias. O rodapé reúne telefone, e-mail e GitHub. O botão de cópia informa se o navegador bloqueou a operação.

## O site em duas telas

![Página de projetos no desktop](docs/desktop.jpg)

<img src="docs/mobile.jpg" width="280" alt="Página de projetos no celular, com navegação em duas linhas">

## Como executar

Com Node.js 22 e pnpm instalados, execute na raiz do repositório.

~~~sh
pnpm install --frozen-lockfile
pnpm dev
~~~

Abra o endereço local que o Vite indicar. Para conferir o código e servir o build de produção localmente, execute os comandos abaixo. O build fica em dist.

~~~sh
pnpm run lint
npm run build
pnpm preview
~~~

## Como o código funciona

| Diretório | Responsabilidade |
| --- | --- |
| src/pages | Projetos, perfil e repositórios. Cada página compõe o conteúdo de uma rota. |
| src/components | Layout com cabeçalho, Outlet e rodapé. Button, Card e CaseStudy são reutilizados. |
| src/services | api.js faz o fetch na API pública do GitHub e verifica o status HTTP. |
| src/hooks | useRepositories controla e cancela a consulta ao GitHub. useGallerySwipe acompanha o gesto na galeria e muda a tela selecionada ao soltar. |
| src/contexts | ThemeContext compartilha o tema. O provedor lê a preferência inicial e salva alterações em localStorage. |
| public | Capturas WebP e ícones das tecnologias, com a licença do Devicon. |

React 18 renderiza as páginas. React Router 7 controla a navegação. Tailwind CSS estiliza os botões e organiza os itens da lista de repositórios. O CSS adapta a grade à largura da tela. No Transágua, o diário usa estado local do React para calcular o progresso, exigir uma justificativa abaixo da meta e limitar a demonstração a 6,25 m. O botão de conferência valida um registro de exemplo no navegador. No Adequa, as abas atualizam o cadastro de exemplo e aceitam navegação pelas setas. No estudo do Transágua, Canvas 2D desenha a água e reage ao ponteiro e ao toque. Os efeitos respeitam a preferência de movimento reduzido. A tipografia usa Source Sans 3, Baskervville em itálico (licenças em `src/assets/fontes`) e Space Grotesk (pacote `@fontsource-variable/space-grotesk`).

Na galeria, a captura acompanha o dedo com `transform`. O React atualiza a seleção quando o gesto termina, considerando a distância e a velocidade do deslize. A ampliação usa `<dialog>` para manter o foco no visor e devolvê-lo ao botão ao fechar.

A consulta é feita pelo navegador em [api.github.com/users/NetoOsants/repos](https://api.github.com/users/NetoOsants/repos?sort=updated&per_page=12). O acesso é público e sujeito ao limite de requisições do GitHub. A aplicação reutiliza a resposta na mesma aba por cinco minutos. Se a consulta demorar mais de sete segundos, o site exibe uma seleção local e permite tentar de novo.

## Publicação e verificação

A Vercel serve o build do Vite. A regra em vercel.json entrega index.html quando alguém abre uma rota diretamente. A partir daí o React Router renderiza a página correspondente. Em produção, foram verificados o acesso direto, a navegação pelo menu, a galeria com ampliação, a API e a persistência do tema após recarregar. As verificações incluíram larguras de 320, 390 e 1440 pixels.

## Reflexão da semana 14

Separar páginas, componentes e serviços me permite mudar uma parte do projeto sabendo onde procurar e quem depende dela. Por exemplo, se o endereço da API mudar, ajusto o serviço. Se a aparência de todos os cartões precisar mudar, ajusto Card. A página GitHub continua responsável por decidir o que mostrar enquanto os dados carregam ou quando ocorre uma falha. Essa divisão ganha importância à medida que mais páginas passam a usar os mesmos recursos.

## Reflexão das semanas 15 e 16

Publicar o portfólio permite que outra pessoa use o que desenvolvi no próprio celular e avalie a navegação, a leitura e as interações. Documentar explica as escolhas que a interface sozinha não revela. O README costuma ser o primeiro contato de um recrutador com o repositório porque aparece na página inicial. Ali ele encontra o problema que resolvi, exemplos visuais e o link para experimentar o resultado. Quem quiser avaliar o código também consegue executar a mesma aplicação localmente.
