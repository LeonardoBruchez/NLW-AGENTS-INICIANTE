 # Documentação: Histórico de Pesquisas (localStorage)

 ## Objetivo

 Implementar um histórico local de perguntas e respostas da IA (sem backend), para salvar, visualizar e reusar interações.

 ## Arquivos envolvidos

- `index.html` — adiciona o container HTML do histórico dentro do formulário.
- `style.css` — estilos para a UI do histórico.
- `script.js` — lógica para salvar/ler localStorage, renderizar lista e integrar com envio da pergunta.

 **Local do arquivo criado:** `HISTORICO_DOCUMENTATION.md`

 ---

 ## Esquema de dados

- Chave no `localStorage`: `searchHistory`
- Cada item salvo (exemplo):

 ```json
 {
   "question": "Qual a melhor build para X?",
   "game": "valorant",
   "timestamp": 1670000000000,
   "response": "Resposta em markdown gerada pela IA"
 }
 ```

 ## Decisões de implementação (por que assim?)

- **localStorage**: simples, imediato e ideal para protótipos e estudos; não requer servidor.
- **Salvar resposta junto**: evita re-executar a chamada à API para ver uma resposta anterior.
- **Dedupe + limite (20)**: evita crescimento ilimitado do storage e mantém histórico relevante.
- **UI**: mostrar a pergunta em linha única (com truncamento) mantém o visual consistente; permitir expandir/mostrar resposta ao clicar.

 ---

 ## Trechos principais (copiar/colar)

 ### HTML (inserir dentro do `<form>` após `#aiResponse`)

 ```html
 <div id="searchHistory" class="search-history">
   <div class="history-header">
     <h3>Histórico de Pesquisas</h3>
     <button type="button" id="clearHistoryBtn" class="clear-history-btn">Limpar tudo</button>
   </div>
   <ul class="history-list"></ul>
 </div>
```

### CSS (adicionar ao final de `style.css`)

 ```css
 /* Search History */
 #searchHistory { margin-top: 2rem; padding-top: 2rem; border-top: 1px solid rgba(255,255,255,0.1); width:100%; }
 .history-header { display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem; }
 .clear-history-btn { background:transparent; border:1px solid rgba(255,255,255,0.2); color:#a8a8b3; padding:0.5rem 1rem; border-radius:4px; }
 .history-list { list-style:none; display:flex; flex-direction:column; gap:0.5rem; max-height:300px; overflow-y:auto; width:100%; }
 .history-list li { display:flex; justify-content:space-between; align-items:center; width:100%; padding:0.75rem 1rem; border-radius:4px; box-sizing:border-box; }
 .history-item-content { flex:1; min-width:0; overflow:hidden; }
 .history-item-text { color:#e1e1e6; font-size:0.95rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:calc(100% - 40px); }
 .history-item-meta { color:#a8a8b3; font-size:0.75rem; }
 .history-item-remove { width:24px; height:24px; flex-shrink:0; background:transparent; border:none; color:#a8a8b3; cursor:pointer; display:flex; align-items:center; justify-content:center; }
```

### JS (funções principais — integrar em `script.js`)

 ```javascript
 const HISTORY_KEY = 'searchHistory'
 const HISTORY_LIMIT = 20

 const loadHistory = () => {
   const s = localStorage.getItem(HISTORY_KEY)
   return s ? JSON.parse(s) : []
 }

 const saveHistoryEntry = (entry) => {
   const history = loadHistory()
   const filtered = history.filter(i => !(i.question === entry.question && i.game === entry.game))
   const updated = [entry, ...filtered].slice(0, HISTORY_LIMIT)
   localStorage.setItem(HISTORY_KEY, JSON.stringify(updated))
 }

 const removeHistoryEntry = (index) => {
   const history = loadHistory()
   history.splice(index,1)
   localStorage.setItem(HISTORY_KEY, JSON.stringify(history))
   renderHistory()
 }

 const clearHistory = () => {
   if (confirm('Tem certeza que deseja limpar todo o histórico?')) {
     localStorage.removeItem(HISTORY_KEY)
     renderHistory()
   }
 }

 const formatTimeAgo = (ts) => { /* Implemente ou cole a função já existente */ }

 const renderHistory = () => {
   const history = loadHistory()
   const historyList = document.querySelector('.history-list')
   if (!historyList) return
   historyList.innerHTML = ''
   if (history.length === 0) { historyList.innerHTML = '<li style="color:#a8a8b3">Nenhuma pesquisa anterior</li>'; return }

   history.forEach((entry, index) => {
     const li = document.createElement('li')
     li.innerHTML = `
       <div class="history-item-content">
         <div class="history-item-text">${entry.question}</div>
         <div class="history-item-meta">${entry.game.toUpperCase()} • ${formatTimeAgo(entry.timestamp)}</div>
         <div class="history-item-response" style="display:none; margin-top:6px; color:#cfcfcf; font-size:0.9rem">${entry.response || ''}</div>
       </div>
       <button type="button" class="history-item-remove" title="Remover">✕</button>
     `

     const content = li.querySelector('.history-item-content')
     const responseDiv = li.querySelector('.history-item-response')
     content.addEventListener('click', () => {
       // preencher inputs
       const q = document.getElementById('questionInput')
       const g = document.getElementById('gameSelect')
       if (q) q.value = entry.question
       if (g) g.value = entry.game
       // mostrar resposta salva (toggle)
       responseDiv.style.display = responseDiv.style.display === 'none' ? 'block' : 'none'
       const aiResponse = document.getElementById('aiResponse')
       if (aiResponse) { const rc = aiResponse.querySelector('.response-content'); if (rc) rc.innerHTML = entry.response || ''; aiResponse.classList.remove('hidden') }
     })

     li.querySelector('.history-item-remove').addEventListener('click', (e) => { e.stopPropagation(); removeHistoryEntry(index) })
     historyList.appendChild(li)
   })
 }
```

 ---

 ## Testes recomendados

- Enviar 3 perguntas diferentes → aparecem 3 entradas no histórico.
- Repetir a mesma pergunta (mesmo jogo) → apenas 1 entrada, movida ao topo.
- Clicar em uma entrada → input preenchido e resposta salva exibida sem re-executar a chamada.
- Remover entrada → localStorage atualizado.
- Limpar tudo → `localStorage.removeItem('searchHistory')`.

 ## Troubleshooting rápido

- IDs importantes: `questionInput`, `gameSelect`, `aiResponse`, `form`, `searchHistory`, `clearHistoryBtn`.
- Se `historyList` estiver `null`, garanta que o script execute após o DOM (script no final do `body` ou `DOMContentLoaded`).
- Para inspecionar dados: `JSON.parse(localStorage.getItem('searchHistory'))` no console.

 ## Próximos passos sugeridos

1. Migrar para IndexedDB se precisar de mais capacidade ou índices.
2. Adicionar backend e sincronização para multi-device e backup.
3. Adicionar export/import (JSON) e opção de criptografia para respostas sensíveis.

 ---

 **Como reaplicar em outro projeto**

1. Copiar o bloco HTML para o local desejado.
2. Colar o CSS no arquivo de estilos do projeto e ajustar conforme tema.
3. Copiar as funções JS e integrar no fluxo que recebe `responseText` da IA (chamar `saveHistoryEntry` e `renderHistory`).
4. Testar com o checklist.

 ---

 ---

 ## Como pedir à IA — formato recomendado

 Para obter respostas claras, completas e acionáveis siga este fluxo em três etapas: **Ask → Plan → Agent**. Use instruções explícitas e marque cada etapa no prompt.

 1) Explique como se fosse para uma criança da 5ª série
 - Comece pedindo "Explique em detalhes como se eu fosse uma criança da quinta série." Isso força linguagem simples, exemplos e analogias.

 2) Peça os "first principles"
 - Solicite: "Explique os first principles (princípios fundamentais) desse assunto". Primeiro princípios são as verdades básicas que não podem ser reduzidas mais — ajuda a entender a base antes de aplicar.

 3) Use `Ask` para a pergunta inicial
 - Formato sugerido:
 ```
 Ask: Explique como funciona X em termos simples.
 ```
 - Aqui você faz a pergunta direta; receba uma explicação curta e clara.

 4) Use `Plan` para solicitar um plano
 - Após a explicação, peça: 
 ```
 Plan: Liste os passos práticos para aplicar/implementar X, com prioridades e tempo estimado.
 ```
 - O modelo deve devolver um plano estruturado (etapas, dependências, ordem).

 5) Use `Agent` para pedir execução/geração
 - Por fim, peça que um "agente" gere artefatos concretos:
 ```
 Agent: Com base no plano, gere [ex.: código, checklist, roteiro] para as etapas 1-3.
 ```
 - Neste passo o modelo atua como criador: escreve o código, produz templates, ou gera conteúdo pronto.

 Exemplo completo de interação (modelo de prompt):
 ```
 Ask: Explique em detalhes como se eu fosse uma criança da quinta série o conceito de X.
 Plan: A partir da explicação, liste um plano em 5 passos para implementar X, com prioridades e tempo estimado.
 Agent: Gere um exemplo de implementação (código ou checklist) para os passos 1-2 do plano.
 ```

 Por que esse fluxo funciona
 - "Ask" garante compreensão simples e imediata.
 - "Plan" transforma entendimento em passos acionáveis.
 - "Agent" converte o plano em artefatos práticos, reduzindo trabalho manual.

 Dicas rápidas
 - Seja explícito no escopo (ex.: "focar em performance, não em UI").
 - Peça limites (ex.: "máx. 300 palavras"), exemplos e casos de teste.
 - Se precisar de correção/iteração, repita o ciclo: refine com novo `Ask` ou ajuste o `Plan`.

 ---

 Se quiser, posso também:

- gerar um adapter para IndexedDB (usar `idb`), ou
- esboçar uma API REST simples para sincronização (endpoints, esquema DB, autenticação).

 ---

 Arquivo gerado automaticamente por ferramenta de assistência. Revise e adapte conforme seu estilo.
