import { expect } from '@playwright/test';
import { Given, When,} from '../support/bdd.js';
import { UsuariosApi } from '../api/UsuariosApi.js';
import { ContaApi } from '../api/ContaApi.js';
import { gerarUsuario } from '../support/dados.js';

Given('que faço um login com o meu usuário do arquivo .env', async ({}) => {
  // Step: Dado que faço um login com o meu usuário do arquivo .env
  // From: features\banco.feature:8:9
});

When('preencho o valor do depósito com {int} reais', async ({}, arg) => {
  // Step: Quando preencho o valor do depósito com 100 reais
  // From: features\banco.feature:11:9
});

When('envio o depósito', async ({}) => {
  // Step: E envio o depósito
  // From: features\banco.feature:12:9
});