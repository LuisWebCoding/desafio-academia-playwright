import { Given, When } from '../support/bdd.js';
import { BancoPage } from '../pages/BancoPage.js';

Given('acesso o módulo do Banco QA na página principal', async ({ page }) => {
  const bancoPage = new BancoPage(page);
  await bancoPage.abrir();
});

When('preencho o valor do depósito com {int} reais', async ({ page }, valor) => {
  const bancoPage = new BancoPage(page);
  await bancoPage.preencher(valor);
});

When('envio o depósito', async ({ page }) => {
  const bancoPage = new BancoPage(page);
  await bancoPage.enviarDeposito();
});
