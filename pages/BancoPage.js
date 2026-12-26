export class BancoPage{
    constructor(page) {
        this.page = page;
        this.botaoAcessarBanco = page.locator('.module-card').filter({hasText: 'Banco QA'}).getByRole('button', {name: 'Acessar'});
        this.campoValorDeposito = page.getByLabel('Valor do depósito');
        this.botaoAdicionarSaldo = page.getByRole('button', {name: 'Adicionar saldo'});
    }

    async abrir() {
        await this.botaoAcessarBanco.click();
    }

    async preencher(valor) {
        await this.campoValorDeposito.fill(String(valor));
    }

    async enviarDeposito() {
        await this.botaoAdicionarSaldo.click();
    }
}
