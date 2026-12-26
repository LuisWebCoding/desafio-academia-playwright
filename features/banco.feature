# language: pt
@desafio
Funcionalidade: Depósito no Banco QA
    Como aluno da academia
    Quero fazer um Depósito na minha conta

    Contexto:
        Dado que faço um login com o meu usuário do arquivo .env

    Cenário: Depósito feito com sucesso pela tela
        Quando preencho o valor do depósito com 100 reais
        E envio o depósito 
        Então vejo a mensagem "Saldo adicionado com sucesso."

    
