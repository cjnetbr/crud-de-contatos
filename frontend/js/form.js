// form.js
// ------------------------------------------
// Camada de controle do formulário
// Responsável por:
// - Capturar eventos do formulário
// - Validar dados antes de enviar ao app
// - Preencher inputs no modo edição
// - Disparar callbacks para o app.js
// - Não fazer fetch
// - Não manipular DOM fora do formulário
// ------------------------------------------

// Registrar eventos do formulário
function registrarEventos(callbacks) {
  // callbacks esperados:
  // - callbacks.onSalvar(dados)
  // - callbacks.onCancelarEdicao()
  // (a ser implementado)
}

// Capturar dados preenchidos pelo usuário
function getDadosDoFormulario() {
  // (a ser implementado)
}

// Validar dados (nome, email, telefone etc.)
function validarDados(dados) {
  // (a ser implementado)
}

// Preencher formulário com dados existentes
function preencherFormularioParaEdicao(contato) {
  // (a ser implementado)
}

// Limpar campos do formulário
function limparFormulario() {
  // (a ser implementado)
}

// Ativar modo edição (mostra botão cancelar)
function ativarModoEdicao() {
  // (a ser implementado)
}

// Desativar modo edição (volta ao normal)
function desativarModoEdicao() {
  // (a ser implementado)
}

export {
  registrarEventos,
  getDadosDoFormulario,
  validarDados,
  preencherFormularioParaEdicao,
  limparFormulario,
  ativarModoEdicao,
  desativarModoEdicao,
};

// Explicação linha a linha
// - Comentário do topo
// - Define as regras de ouro do módulo:
// - só controla formulário
// - sem fetch
// - sem estado global
// - sem manipular interface fora do <form>
// Esse isolamento reduz complexidade e bugs.

// registrarEventos(callbacks)
// Este é o “cérebro” do módulo.
// Ele vai:
// - conectar o submit do formulário ao aplicativo
// - conectar o botão “cancelar edição”
// - receber callbacks vindos do app.js
// - nunca chamar api.js diretamente

// getDadosDoFormulario()
// Extrairá:
// - nome
// - email
// - telefone
// - categoria
// - favorito
// E retornará um objeto JS com os dados crus.

// validarDados(dados)
// Aqui implementaremos todas as regras:
// - texto vazio
// - tamanho mínimo/máximo
// - email válido
// - telefone válido
// Por enquanto, só estrutura.

// preencherFormularioParaEdicao(contato)
// Preenche os inputs, mas não toma decisões — só exibe.

// limparFormulario()
// Reseta tudo após salvar nova criação ou edição.

// ativarModoEdicao() / desativarModoEdicao()
// Controlam a transição visual entre:
// - modo criar
// - modo editar

// Exportação
// Expondo apenas as funções necessárias.
