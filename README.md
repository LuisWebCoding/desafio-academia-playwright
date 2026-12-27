# Academia de Automação: Playwright + Cucumber

Testes automatizados da plataforma [Testa aí QA](https://projeto-front-automacao.vercel.app/).

## Como rodar

1. Instale as dependências: `npm install`
2. Instale o navegador: `npx playwright install chromium`
3. Copie o `.env.example` para `.env` e coloque o seu usuário do site
4. Rode os testes: `npm test`
5. Veja o relatório: `npm run report`

## Desafio Banco QA
Ao rodar ' npm test -- --grep "@desafio" ', você verá dois testes rodando no terminal:
1. Tela: login com o usuário do .env, entrada no Banco QA, depósito de 100 e conferência da mensagem.
2. API: login pela API guardando o token, depósito de 100 com o token, conferência do status 201 e da mensagem.

Arquivos criados para o desafio:
features/banco.feature: cenário de depósito pela tela.
pages/BancoPage.js: Page Object da tela do Banco QA.
steps/banco.steps.js: steps de acessar o módulo, preencher o valor e enviar o depósito.

Arquivos alterados para o desafio:
features/api.feature: cenário @desafio de depósito pela api.
steps/api.steps.js: steps do login pela api com .env e do déposito
api/ContaApi.js: criação do método de déposito com parâmetro de (token, valor)
README.md: alteração com especificações do desafio.

Para ver o navegador abrindo: `npm run test:headed`
Para rodar só uma tag: `npm test -- --grep "@login"`
