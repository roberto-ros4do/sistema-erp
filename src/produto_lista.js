function carregarProdutos() {
    try {
        const nome = document.getElementById('nomeProd').value;
        const valorMin = document.getElementById('valorMin').value;
        const valorMax = document.getElementById('valorMax').value;
        const estoqMin = document.getElementById('estoqMin').value;
        const estoqMax = document.getElementById('estoqMax').value;
        fetch(`http://localhost:8080/produtos?${nome}&${valorMin}&${valorMax}&${estoqMin}&${estoqMax}`)
        .then(response => response.json())
        .then(produtos => {
            const tabela = document.getElementById('tabela');
            tabela.innerHTML = ''; // Limpa a tabela antes de adicionar os produtos
            produtos.forEach(produto => {
                const linha = document.createElement('tr');
                linha.innerHTML = `
                    <td>${produto.id}</td>
                    <td>${produto.nome}</td>
                    <td>${produto.preco.toFixed(2)}</td>
                    <td>${produto.estoque}</td>
                    <td>${produto.quemCad}</td>
                    <td>${new Date(produto.dataCadastro).toLocaleDateString()}</td>
                `;
                tabela.appendChild(linha);
            });
        }
        );
    } catch (error) {
        console.error("Erro ao carregar os produtos:", error);
    }
}
