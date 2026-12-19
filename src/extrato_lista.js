function carregareExtrato() {
    try {
        const tipo = document.getElementById('select').value;
        const quemFez = document.getElementById('quemFez').value;
        const nome = document.getElementById('nomeProd').value;
        const valorMin = document.getElementById('valorMin').value;
        const valorMax = document.getElementById('valorMax').value;
        const dataInicial = document.getElementById('dataInicial').value;
        const dataUltima = document.getElementById('dataUltima').value;
        fetch(`http://localhost:8080/extrato?${quemFez}&${tipo}&${valorMin}&${valorMax}&${dataInicial}&${dataUltima}`)
        .then(response => response.json())
        .then(transacoes => {
            const tabela = document.getElementById('tabela');
            tabela.innerHTML = ''; // Limpa a tabela antes de adicionar os produtos
            transacoes.forEach(transacao => {
                const linha = document.createElement('tr');
                linha.innerHTML = `
                    <td>${transacao.tipo}</td>
                    <td>${transacao.quemFez}</td>
                    <td>${transacao.valor.toFixed(2)}</td>
                    <td>${transacao.data}</td>
                    <td>${transacao.horario}</td>
                `;
                tabela.appendChild(linha);
            });
        }
        );
    } catch (error) {
        console.error("Erro ao carregar os produtos:", error);
    }
}
