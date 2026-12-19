addEventListener('submit', async (event) => {
    try {
        event.preventDefault();
        const nome = document.getElementById('nomeProd').value
        const preco = document.getElementById('precoProd').value
        const estoque = document.getElementById('estoqueProd').value
        const invest = document.getElementById('investProd').value
        resposta = await fetch('http://localhost:8080/produtos', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                nome,
                preco,
                estoque,
                invest
            })
        })
        if (!resposta.ok) {
            throw new Error('Erro ao cadastrar produto')
        }
    } catch (error) {
        console.error('Erro ao cadastrar produto:', error)
    }
    const formulario = document.getElementById('formulario')
    formulario.reset()
})