addEventListener('click', (event) => {
    try{
        const login = document.getElementById('login').value;
        const senha = document.getElementById('senha').value;
        fetch('http://localhost:8080/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ login, senha })
        })
        if (!resposta.ok) {
            throw new Error('Erro ao realizar login');
        }
        window.location.href = 'index.html';
    }catch(error){
        console.error("Erro ao capturar os valores de login e senha:", error);
    }
    const formulario = document.getElementById('formulario')
    formulario.reset()
})