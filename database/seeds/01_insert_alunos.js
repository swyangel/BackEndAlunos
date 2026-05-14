/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> } 
 */
exports.seed = async function(knex) {
// Limpa a tabela antes de inserir
await knex('alunos').del();
// Insere um array de objetos
await knex('alunos').insert([
{ nome: 'João Pereira', idade: 15, numero_chamada: 1 },
{ nome: 'Diego Santos', idade: 18, numero_chamada: 2 },
{ nome: 'Maria Silva', idade: 16, numero_chamada: 3 }
]);
};