const Usuario = require('./usuario.model');
const Perfil = require('./perfil.model');
const Categoria = require('./categoria.model');
const Produto = require('./produto.model');
const Cliente = require('./cliente.model');
const Ingrediente = require('./ingrediente.model');
const Pedido = require('./pedido.model');

// 1:1 - Usuario e Perfil
Usuario.hasOne(Perfil, {
  foreignKey: 'usuarioId',
  as: 'perfil'
});

Perfil.belongsTo(Usuario, {
  foreignKey: 'usuarioId',
  as: 'usuario'
});

// 1:N - Categoria e Produto
Categoria.hasMany(Produto, {
  foreignKey: 'categoriaId',
  as: 'produtos'
});

Produto.belongsTo(Categoria, {
  foreignKey: 'categoriaId',
  as: 'categoria'
});

module.exports = {
  Usuario,
  Perfil,
  Categoria,
  Produto,
  Cliente,
  Ingrediente,
  Pedido
};

// N:N - Produto e Ingrediente
Produto.belongsToMany(Ingrediente, {
  through: 'ProdutoIngrediente',
  foreignKey: 'produtoId',
  as: 'ingredientes'
});

Ingrediente.belongsToMany(Produto, {
  through: 'ProdutoIngrediente',
  foreignKey: 'ingredienteId',
  as: 'produtos'
});

// 1:N - Cliente e Pedido
Cliente.hasMany(Pedido, {
  foreignKey: 'clienteId',
  as: 'pedidos'
});

Pedido.belongsTo(Cliente, {
  foreignKey: 'clienteId',
  as: 'cliente'
});

// N:N - Pedido e Produto
Pedido.belongsToMany(Produto, {
  through: 'PedidoProduto',
  foreignKey: 'pedidoId',
  as: 'produtos'
});

Produto.belongsToMany(Pedido, {
  through: 'PedidoProduto',
  foreignKey: 'produtoId',
  as: 'pedidos'
});
