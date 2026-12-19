function carregarNumeros() {
    // Simulando a carga de dados
    try{
        fetch("http://localhost:8080/dados")
        .then(response => response.json()) //response é um objeto que contém o conteúdo do corpo da resposta, e o método json() é usado para extrair os dados JSON do corpo da resposta.
        .then(dados => {
            document.getElementById("produtosCadastrados").textContent = dados.produtosCadastrados;
            document.getElementById("saldo").textContent = `R$${dados.saldo.toFixed(2)}`;
            document.getElementById("estoqueBaixo").textContent = dados.estoqueBaixo;
            document.getElementById("usuariosAtivos").textContent = dados.usuariosAtivos;
        });
    }
    catch(error) {
        console.error("Erro ao carregar os números:", error);
    }
}
carregarNumeros();
