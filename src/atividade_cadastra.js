addEventListener('submit', async (event) => {
    try {
        event.preventDefault();
        const nome = document.getElementById('nomeProd').value
        const id = document.getElementById('idProd').value
        const tipo = document.getElementById('sel').value
        const valor = document.getElementById('valorEnvolvido').value
        const unid = document.getElementById('unid').value
        resposta = await fetch('http://localhost:8080/movimentacoes', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                nome,
                id,
                tipo,
                valor,
                unid
            })
        })
        if (!resposta.ok) {
            throw new Error('Erro ao cadastrar movimentação')
        }
    } catch (error) {
        console.error('Erro ao cadastrar movimentação:', error)
    }
    const formulario = document.getElementById('formulario')
    formulario.reset()
})