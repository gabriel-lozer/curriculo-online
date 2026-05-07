// Função para trocar entre tema claro e escuro
function trocarTema() {

    // Adiciona ou remove a classe do tema claro
    document.body.classList.toggle("tema-claro");
}



// Função para abrir o menu no celular
function abrirMenu() {

    // Pega o menu pelo ID
    let menu = document.getElementById("menu");

    // Adiciona ou remove a classe ativa
    menu.classList.toggle("ativo");
}



// Função usada no formulário de contato
function validarFormulario(event) {

    // Impede o envio automático do formulário
    event.preventDefault();

    // Pega os valores digitados
    let nome = document.getElementById("nome").value;

    let email = document.getElementById("email").value;

    let mensagem = document.getElementById("mensagem").value;


    // Verifica se algum campo ficou vazio
    if (nome === "" || email === "" || mensagem === "") {

        alert("Por favor, preencha todos os campos.");

        return;
    }


    // Verifica se o email possui um formato válido
    if (!email.includes("@") || !email.includes(".")) {

        alert("Digite um email válido.");

        return;
    }


    // Mensagem de sucesso
    alert("Mensagem enviada com sucesso!");


    // Limpa os campos após o envio
    document.getElementById("nome").value = "";

    document.getElementById("email").value = "";

    document.getElementById("mensagem").value = "";
}