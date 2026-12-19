function carregarAtividade() {
    try {
        const nome = document.getElementById('nomeProd').value;
        const quemFez = document.getElementById('quemFez').value;
        const idProd = document.getElementById('idProd').value;
        const unidMin = document.getElementById('unidMin').value;
        const unidMax = document.getElementById('unidMax').value;
        const valorMin = document.getElementById('valorMin').value;
        const valorMax = document.getElementById('valorMax').value;
        const dataInicial = document.getElementById('dataInicial').value;
        const dataUltima = document.getElementById('dataUltima').value;
        const tipo = document.getElementById('select').value;
        fetch(`http://localhost:8080/movimentacoes?${nome}&${quemFez}&${idProd}&${unidMin}&${unidMax}&${valorMin}&${valorMax}&${dataInicial}&${dataUltima}&${tipo}`)
        .then(response => response.json())
        .then(movimentacoes => {
            const tabela = document.getElementById('tabela');
            tabela.innerHTML = ''; // Limpa a tabela antes de adicionar os produtos
            movimentacoes.forEach(movimentacao => {
                const linha = document.createElement('tr');
                linha.innerHTML = `
                    <td>${movimentacao.id}</td>
                    <td>${movimentacao.nome}</td>
                    <td>${movimentacao.tipo}</td>
                    <td>${movimentacao.unid}</td>
                    <td>${movimentacao.data}</td>
                    <td>${movimentacao.valor}</td>
                `;
                tabela.appendChild(linha);
            });
        }
        );
    } catch (error) {
        console.log(`Erro ao carregar movimentações: ${error}`);
    }
}