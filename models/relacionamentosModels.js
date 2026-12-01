const Usuario = require('./usuario.model');
const Perfil = require('./perfil.model');
const Categoria = require('./categoria.model');
const Produto = require('./produto.model');
const Cliente = require('./cliente.model');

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
  Cliente
};
