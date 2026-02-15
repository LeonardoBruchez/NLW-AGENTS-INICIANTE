const apiKeyInput = document.getElementById('apiKey')
const gameSelect = document.getElementById('gameSelect')
const questionInput = document.getElementById('questionInput')
const askButton = document.getElementById('askButton')
const aiResponse = document.getElementById('aiResponse')
const form = document.getElementById('form')

// Search History Configuration
const HISTORY_KEY = 'searchHistory'
const HISTORY_LIMIT = 20
const searchHistoryContainer = document.getElementById('searchHistory')
const historyList = document.querySelector('.history-list')
const clearHistoryBtn = document.getElementById('clearHistoryBtn')

// Load history from localStorage
const loadHistory = () => {
  const stored = localStorage.getItem(HISTORY_KEY)
  return stored ? JSON.parse(stored) : []
}

// Save history entry
const saveHistoryEntry = (entry) => {
  const history = loadHistory()
  
  // Remove duplicate if exists (same question + game)
  const filteredHistory = history.filter(
    item => !(item.question === entry.question && item.game === entry.game)
  )
  
  // Add new entry at the beginning
  const updatedHistory = [entry, ...filteredHistory].slice(0, HISTORY_LIMIT)
  
  localStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory))
}

// Remove specific history entry
const removeHistoryEntry = (index) => {
  const history = loadHistory()
  history.splice(index, 1)
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history))
  renderHistory()
}

// Clear all history
const clearHistory = () => {
  if (confirm('Tem certeza que deseja limpar todo o histórico?')) {
    localStorage.removeItem(HISTORY_KEY)
    renderHistory()
  }
}

// Format time difference
const formatTimeAgo = (timestamp) => {
  const now = Date.now()
  const diff = now - timestamp
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)
  
  if (minutes < 1) return 'Agora'
  if (minutes < 60) return `${minutes}m atrás`
  if (hours < 24) return `${hours}h atrás`
  if (days < 7) return `${days}d atrás`
  
  const date = new Date(timestamp)
  return date.toLocaleDateString('pt-BR')
}

// Render history list
const renderHistory = () => {
  const history = loadHistory()
  historyList.innerHTML = ''
  
  if (history.length === 0) {
    historyList.innerHTML = '<li style="color: #a8a8b3; cursor: default;">Nenhuma pesquisa anterior</li>'
    return
  }
  
  history.forEach((entry, index) => {
    const li = document.createElement('li')
    li.innerHTML = `
      <div class="history-item-content">
        <div class="history-item-text">${entry.question}</div>
        <div class="history-item-meta">${entry.game.toUpperCase()} • ${formatTimeAgo(entry.timestamp)}</div>
      </div>
      <button type="button" class="history-item-remove" title="Remover">✕</button>
    `
    
    // Click on item to show saved response
    li.querySelector('.history-item-content').addEventListener('click', () => {
      questionInput.value = entry.question
      gameSelect.value = entry.game
      questionInput.focus()
      
      // If response is saved, display it without asking again
      if (entry.response) {
        aiResponse.querySelector('.response-content').innerHTML = markdownToHTML(entry.response)
        aiResponse.classList.remove('hidden')
      }
    })
    
    // Click on remove button
    li.querySelector('.history-item-remove').addEventListener('click', (e) => {
      e.stopPropagation()
      removeHistoryEntry(index)
    })
    
    historyList.appendChild(li)
  })
}

// Event listeners for history
clearHistoryBtn.addEventListener('click', (e) => {
  e.preventDefault()
  clearHistory()
})

// Load history on page load
renderHistory()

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

    // Save to history with response
    saveHistoryEntry({
      question: question,
      game: game,
      timestamp: Date.now(),
      response: text
    })
    renderHistory()

  } catch(error) {
    console.log('Error', error)
  } finally {
    askButton.disabled =  false
    askButton.textContent = 'Perguntar'
    askButton.classList.remove('loading')
  }
 
}
form.addEventListener('submit', enviarFormulario)