// helpers.js
// ------------------------------------------
// Funções utilitárias gerais
// Responsáveis por:
// - Validar valores simples
// - Sanitizar e normalizar textos
// - Facilitar reuso de lógica
// - Nenhuma função deve acessar DOM, fetch ou estado global
// ------------------------------------------

// Validar email
function validarEmail(email) {
  // (a ser implementado)
}

// Validar telefone
function validarTelefone(telefone) {
  // (a ser implementado)
}

// Remover espaços extras / normalizar texto
function normalizarTexto(str) {
  // (a ser implementado)
}

// Verificar se valor é vazio (string vazia)
function eVazio(valor) {
  // (a ser implementado)
}

export { validarEmail, validarTelefone, normalizarTexto, eVazio };

// Explicação linha a linha
// Comentário inicial
// Define o papel do módulo:
// - funções puramente lógicas
// - zero DOM, zero fetch, zero estado
// - totalmente reutilizáveis
// Esse isolamento evita acoplamento acidental.

// validarEmail(email)
// Função para verificar estrutura básica do email.

// validarTelefone(telefone)
// Apenas estrutura simples por enquanto.
// Depois podemos melhorar (regex, máscara, etc.).

// normalizarTexto(str)
// Remove espaços, deixa caixa consistente, etc.

// eVazio(valor)
// Função simples, mas muito usada para validação.

// Exportação
// Exportamos tudo para uso em form.js e possivelmente app.js.
