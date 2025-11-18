// api.js
// ------------------------------------------
// Camada de comunicação com a API Fake
// (JSON Server)
// Responsável por:
// - Fazer requisições HTTP
// - Retornar dados tratados
// - Não manipular DOM
// - Não acessar o estado global
// ------------------------------------------

const BASE_URL = "http://localhost:3000/contatos";

// Buscar todos os contatos
function buscarContatos() {
  // (a ser implementado)
}

// Criar novo contato
function criarContato(dados) {
  // (a ser implementado)
}

// Atualizar contato existente
function atualizarContato(id, dados) {
  // (a ser implementado)
}

// Remover contato
function removerContato(id) {
  // (a ser implementado)
}

export { buscarContatos, criarContato, atualizarContato, removerContato };

// Explicação linha a linha
// Comentário do topo
// Define claramente o papel do módulo:
// - acesso a dados
// - nenhuma responsabilidade visual ou de estado
// Isso evita confusão futura.

// const BASE_URL
// Centraliza o endpoint da API.
// Se mudar a rota no futuro, alteramos aqui apenas.

// buscarContatos()
// Função que fará o GET.

// criarContato(dados)
// Função que fará o POST.

// atualizarContato(id, dados)
// Função que fará o PUT/PATCH.

// removerContato(id)
// Função que fará o DELETE.

// export { ... }
// Expõe apenas as funções necessárias para o app.js.
