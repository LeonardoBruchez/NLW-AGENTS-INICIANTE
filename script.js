const apiKeyInput = document.getElementById('apiKey')
const gameSelect = document.getElementById('gameSelect')
const questionInput = document.getElementById('questionInput')
const askButton = document.getElementById('askButton')
const aiResponse = document.getElementById('aiResponse')
const form = document.getElementById('form')

const markdownToHTML = (text) => {
  const converter = new showdown.Converter()
  return converter.makeHtml(text)
}

const perguntarIA = async(question, game, apiKey) => {
  const model = "gemini-2.5-flash"
  const geminiURL = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`
  const pergunta = `
    ## Especialidade
    Você é um especialista assistente de meta para o jogo ${game}

    ## Tarefa
    Você deve responder as perguntas do usuário com base no seu conhecimento do jogo, estratégias,builds/ou setups e dicas

    ## Regras
    - Responda apenas em Portugues
    - Se você não sabe a resposta,responda com 'Não sei' e não tente inventar uma resposta...
    - Se a pergunta não está relacionada ao jogo, responda com 'Essa pergunta não está relacionada ao jogo'
    - Considere a data atual ${new Date().toLocaleDateString()}
    - Faça pesquisas atualizadas sobre o patch atual, baseado na data atual,para dar uma resposta coerente.
    - Nunca responda itens que você não tenha certeza de que existe no patch atual.

    ## Resposta
    - Economize na resposta, seja direto e responda no máximo 500 caracteres. 
    - Responda em markdown
    - Não precisa fazer nenhuma saudação ou despedida, apenas responda o qu o usuário está querendo.

    ## Exemplo de resposta
    pergunta do usuário: Quais as funções de agentes atualmente
    resposta: As funções de agentes atualmente são: \n\ **Funções:**\n\nColoque as funções dos agents aqui\n\n**O que cada função faz:**\n\ncoloque o que cada função faz\n\n**Dê tres exemplos de agentes atuais de cada função  e diga que são apenas alguns exemplos:**\n\ncoloque os exemplos aqui\n\n

    --- 
    Aqui está a pergunta do usuário: ${question}
  ` 

  const contents = [{
    role: "user",
    parts: [{
      text: pergunta
    }]
  }]

  const tools = [{
    google_search: {}
  }]

  // chamada API
  const response = await fetch(geminiURL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      contents,
      tools
    })
  })

  const data = await response.json()
  return data.candidates[0].content.parts[0].text
}

const enviarFormulario = async (event) => {
  event.preventDefault()
  const apiKey = apiKeyInput.value
  const game = gameSelect.value
  const question = questionInput.value

  if(apiKey == '' || game == '' || question == '') {
    alert('Por favor, preencha todos os campos')
    return
  }

  askButton.disabled = true
  askButton.textContent = 'Perguntando...'
  askButton.classList.add('loading')

  try {
    const text = await perguntarIA(question, game, apiKey)
    aiResponse.querySelector('.response-content').innerHTML = markdownToHTML(text)
    aiResponse.classList.remove('hidden')

  } catch(error) {
    console.log('Error', error)
  } finally {
    askButton.disabled =  false
    askButton.textContent = 'Perguntar'
    askButton.classList.remove('loading')
  }
 
}
form.addEventListener('submit', enviarFormulario)