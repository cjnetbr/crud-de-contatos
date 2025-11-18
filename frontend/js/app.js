// app.js
// ------------------------------------------
// Módulo orquestrador da aplicação.
// Responsável por:
// - Inicializar o app
// - Controlar o estado global
// - Coordenar API, UI e formulário
// ------------------------------------------

// Estado global centralizado
const estado = {
  contatos: [],
  carregando: false,
  erro: null,
  contatoEditando: null,
};

// Inicialização do app
function start() {
  // (a ser implementado)
}

// Buscar contatos da API
function loadContatos() {
  // (a ser implementado)
}

// Decidir se cria ou edita
function handleSalvarContato(dados) {
  // (a ser implementado)
}

// Selecionar contato para edição
function handleEditarContato(id) {
  // (a ser implementado)
}

// Remover contato
function handleRemoverContato(id) {
  // (a ser implementado)
}

// Ativar/desativar loading
function setLoading(flag) {
  // (a ser implementado)
}

// Registrar erro
function setError(msg) {
  // (a ser implementado)
}

// Exportar funções necessárias
export {
  start,
  handleSalvarContato,
  handleEditarContato,
  handleRemoverContato,
};

//Explicação linha a linha
// Linha 1–6
// Comentários descrevem o papel do módulo.
// Isso serve como documentação interna.

// Bloco estado
// É o coração da aplicação.

// start()
// Será o ponto de entrada da aplicação.

// loadContatos()
// Será o fluxo responsável por buscar dados do backend.

// handleSalvarContato()
// Controla criação e edição — mas só na implementação futura.

// handleEditarContato() e handleRemoverContato()
// Mantêm a lógica centralizada aqui, e não na UI.

// setLoading() e setError()
// Permitem ao app controlar estados visuais e mensagens de forma consistente.

// export {}
// Expõe apenas o que o front-end precisa usar.
