# 🎮 NLW Agents - Assistente de Meta

> Projeto desenvolvido durante o **NLW Agents** da Rocketseat na modalidade **Iniciante**

## 📋 Sobre o Projeto

Este é um assistente de IA especializado em jogos que utiliza a API do Google Gemini para fornecer estratégias, builds e dicas para diferentes jogos competitivos.

### 🎯 Funcionalidades

- 🤖 Integração com IA (Google Gemini)
- 🎮 Suporte a múltiplos jogos (Valorant, League of Legends, CS:GO)
- 📝 Conversão de Markdown para HTML
- 🔍 Pesquisa em tempo real via Google Search
- 🎨 Interface responsiva e moderna

## 🛠️ Tecnologias Utilizadas

### Frontend
- **HTML5** - Estrutura semântica
- **CSS3** - Estilização com gradientes e animações
- **JavaScript (ES6+)** - Lógica de aplicação
- **Google Fonts (Inter)** - Tipografia

### Bibliotecas Externas
- **Showdown.js** - Conversor Markdown para HTML
- **Google Gemini API** - Modelo de IA (gemini-2.5-flash)

### APIs
- **Google Generative AI** - Processamento de linguagem natural
- **Google Search API** - Pesquisa em tempo real

## 🏗️ Arquitetura do Projeto

```
NLW-AGENTS-INICIANTE/
├── 📁 assets/
│   ├── bg.jpg          # Background do projeto
│   └── logo.png        # Logo do NLW
├── 📄 index.html       # Estrutura principal
├── 📄 style.css        # Estilos e animações
├── 📄 script.js        # Lógica da aplicação
└── 📄 README.md        # Documentação
```

## 🚀 Setup e Configuração

### Pré-requisitos
- Navegador web moderno
- API Key do Google Gemini

### Instalação

1. **Clone o repositório**
```bash
git clone [url-do-repositorio]
cd NLW-AGENTS-INICIANTE
```

2. **Obtenha sua API Key**
   - Acesse [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Crie uma nova API Key
   - Copie a chave para usar no projeto

3. **Execute o projeto**
   - Abra o arquivo `index.html` em seu navegador
   - Ou use um servidor local:
```bash
# Com Python
python -m http.server 8000

# Com Node.js (npx)
npx serve .
```

### Configuração da API

1. Abra o projeto no navegador
2. Insira sua API Key do Gemini no campo "API KEY"
3. Selecione um jogo da lista
4. Digite sua pergunta e clique em "Perguntar"

## 💻 Padrões de Projeto

### Estrutura de Código
- **Modularização**: Separação clara entre HTML, CSS e JS
- **Responsividade**: Design adaptável para diferentes telas
- **Acessibilidade**: Uso de elementos semânticos HTML5

### Padrões JavaScript
- **Async/Await**: Para operações assíncronas com a API
- **Event Listeners**: Para interação com formulários
- **Error Handling**: Tratamento de erros com try/catch
- **DOM Manipulation**: Manipulação dinâmica do DOM

### Padrões CSS
- **Flexbox**: Layout responsivo
- **CSS Grid**: Estrutura de componentes
- **Animações**: Transições suaves e keyframes
- **Gradientes**: Design moderno com gradientes

## 🔧 Funcionalidades Técnicas

### Integração com IA
```javascript
// Exemplo de chamada para a API Gemini
const response = await fetch(geminiURL, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ contents, tools })
})
```

### Conversão Markdown
```javascript
// Conversão de Markdown para HTML
const markdownToHTML = (text) => {
  const converter = new showdown.Converter()
  return converter.makeHtml(text)
}
```

## 🎨 Design System

### Cores
- **Primária**: `#9572FC` (Roxo)
- **Secundária**: `#43E7AD` (Verde)
- **Acento**: `#E2D45C` (Amarelo)
- **Fundo**: `#121214` (Escuro)
- **Texto**: `#FFFFFF` (Branco)

### Tipografia
- **Fonte**: Inter (Google Fonts)
- **Pesos**: 100-900
- **Line-height**: 160%

## 📱 Responsividade

O projeto é totalmente responsivo e funciona em:
- 📱 Dispositivos móveis
- 💻 Desktops
- 🖥️ Tablets

## 🔒 Segurança

- API Key é armazenada apenas no frontend (não recomendado para produção)
- Validação de campos obrigatórios
- Tratamento de erros de API

## 📸 Preview

🔗 [Acesse o portfólio online](https://leonardobruchez.github.io/NLW-AGENTS-INICIANTE/)  
<br>
<br>
<div align="center">
  <strong>Desenvolvido com ❤️ durante o NLW Agents Iniciante</strong>
</div>

