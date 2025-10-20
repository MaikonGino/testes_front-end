// Este bloco descreve um conjunto de testes, nossa "Suíte de Teste"
describe('Teste do Formulário de Contato', () => {

    // Este bloco é o nosso "Caso de Teste" específico
    it('Deve preencher o formulário, exibir a mensagem de sucesso e limpar os campos', () => {
    // Passo 1: Visitar a página que queremos testar
            cy.visit('./index.html');
    
            // Passo 2: Encontrar o campo de nome pelo seu ID e digitar nele
            cy.get('#name').type('Maikon Teste');
    
            // Passo 3: Encontrar o campo de email pelo seu ID e digitar nele
            cy.get('#email').type('maikon@exemplo.com');
    
            // Passo 4: Encontrar o botão de envio pelo seu ID e clicar nele
            cy.get('#submit-btn').click();
    
            // Passo 5: A asserção/verificação da mensagem de sucesso.
            cy.get('#message').should('have.text', 'Formulário enviado com sucesso!');
    
            // Passo 6: VERIFICA SE OS CAMPOS FORAM LIMPOS - LINHAS NOVAS ADICIONADAS
            cy.get('#name').should('have.value', '');
            cy.get('#email').should('have.value', '');
    });

});