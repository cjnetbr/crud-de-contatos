// ui.js
// ------------------------------------------
// Camada de Interface (DOM)
// Responsável por:
// - Renderizar lista de contatos
// - Exibir mensagens (erro, loading)
// - Preencher formulário ao editar
// - Nunca fazer fetch
// - Nunca acessar o estado global diretamente
// ------------------------------------------

// Renderizar lista completa
function renderLista(contatos) {
  // (a ser implementado)
}

// Mostrar loading
function mostrarLoading() {
  // (a ser implementado)
}

// Ocultar loading
function ocultarLoading() {
  // (a ser implementado)
}

// Mostrar erro
function mostrarErro(mensagem) {
  // (a ser implementado)
}

// Limpar erro
function limparErro() {
  // (a ser implementado)
}

// Preencher formulário com dados para edição
function preencherFormulario(contato) {
  // (a ser implementado)
}

// Limpar lista antes de re-renderizar
function limparLista() {
  // (a ser implementado)
}

export {
  renderLista,
  mostrarLoading,
  ocultarLoading,
  mostrarErro,
  limparErro,
  preencherFormulario,
  limparLista,
};

// Explicação linha a linha
// Comentário inicial
// Define a responsabilidade do módulo → apenas DOM.
// Não haverá acesso ao estado global.
// Não haverá fetch.

// renderLista(contatos)
// Será responsável por reconstruir a UL do HTML.

// mostrarLoading() / ocultarLoading()
// Controlar <p id="loading">.

// mostrarErro() / limparErro()
// Controlar <p id="erro">.

// preencherFormulario(contato)
// Preenche os inputs visualmente.

// limparLista()
// Remove itens antes de re-renderizar.

// Exportação
// Expondo apenas o necessário para o app.js.
