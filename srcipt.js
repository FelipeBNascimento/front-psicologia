
document.getElementById('formulario').addEventListener('submit', async (event) => {
        // Impede a página de recarregar
        event.preventDefault(); 


        // constante da url

        const URL_API = 'https://api-psicologia-y8yj.onrender.com';

        // Seleciona o botão para dar feedback visual de carregamento
        const botaoSubmit = event.target.querySelector('.contato__comunicacao__formulario__botao');
        const textoOriginalBotao = botaoSubmit.innerText;
        botaoSubmit.innerText = "Enviando...";
        botaoSubmit.disabled = true;

        // Monta o objeto exatamente igual ao PacienteRequest do seu Java
        const pacienteRequest = {
            nome: document.getElementById('nome').value.trim(),
            telefone: document.getElementById('telefone').value.trim(),
            email: document.getElementById('email').value.trim(),
            mensagem: document.getElementById('mensagem').value.trim()
        };

        try {
            // Faz a chamada HTTP para o seu Spring Boot
            const response = await fetch(`${URL_API}/v1/pacientes`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(pacienteRequest)
            });

            if (response.ok) {
                alert('Mensagem enviada com sucesso! A Dra. Paula receberá seu contato por e-mail.');
                document.getElementById('formulario').reset(); 
            } else {
                // Aqui capturamos a classe ErroResposta que criamos no seu Java!
                const erroServidor = await response.json();
                
                if (erroServidor.mensagens && erroServidor.mensagens.length > 0) {
                    // Une todas as mensagens da lista separadas por uma quebra de linha
                    alert(`Não foi possível enviar:\n- ${erroServidor.mensagens.join('\n- ')}`);
                } else {
                    alert('Ocorreu um erro inesperado. Tente novamente mais tarde.');
                }
            }
        } catch (error) {
            console.error('Erro na requisição:', error);
            alert('Não foi possível conectar ao servidor backend. Verifique se a API Java está rodando.');
        } finally {
            // Restaura o botão após o término do fluxo
            botaoSubmit.innerText = textoOriginalBotao;
            botaoSubmit.disabled = false;
        }
    });