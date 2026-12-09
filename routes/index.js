const express = require('express');
const router = express.Router();

const Categoria = require('../models/categoria.model');
const Produto = require('../models/produto.model');
const Cliente = require('../models/cliente.model');
const Ingrediente = require('../models/ingrediente.model');
const Pedido = require('../models/pedido.model');

const { autenticado } = require('../middlewares/auth');
const { permitirCargos } = require('../middlewares/autorizacao');
const { PERMISSOES } = require('../config/cargos');

router.use(autenticado);

Object.keys(PERMISSOES).forEach((modulo) => {
  router.use('/' + modulo, permitirCargos(...PERMISSOES[modulo]));
});


router.get('/', (req, res) => {
  res.render('home', { titulo: 'Início' });
});

router.get('/categorias', async (req, res) => {
  const categorias = await Categoria.findAll({
    order: [['nome', 'ASC']],
    raw: true
  });

  res.render('categorias', { titulo: 'Categorias', categorias });
});

router.get('/categorias/cadastrar', (req, res) => {
  res.render('cadastrarCategoria', { titulo: 'Nova categoria' });
});

router.post('/categorias', async (req, res) => {
  const nome = req.body.nome;
  const descricao = req.body.descricao;

  await Categoria.create({
    nome: nome,
    descricao: descricao
  });

  res.redirect('/categorias');
});

router.get('/categorias/:id/editar', async (req, res) => {
  const id = req.params.id;

  const categoria = await Categoria.findByPk(id, { raw: true });

  if (!categoria) {
    return res.redirect('/categorias');
  }

  res.render('editarCategoria', { titulo: 'Editar categoria', categoria });
});

router.put('/categorias/:id', async (req, res) => {
  const id = req.params.id;
  const nome = req.body.nome;
  const descricao = req.body.descricao;

  const categoria = await Categoria.findByPk(id);

  if (categoria) {
    categoria.nome = nome;
    categoria.descricao = descricao;
    await categoria.save();
  }

  res.redirect('/categorias');
});

router.delete('/categorias/:id', async (req, res) => {
  const id = req.params.id;

  const categoria = await Categoria.findByPk(id);

  if (categoria) {
    await categoria.destroy();
  }

  res.redirect('/categorias');
});

// PRODUTOS

// Listar (com categoria e ingredientes)
router.get('/produtos', async (req, res) => {
  const produtosEncontrados = await Produto.findAll({
    include: [
      { model: Categoria, as: 'categoria' },
      { model: Ingrediente, as: 'ingredientes' }
    ],
    order: [['nome', 'ASC']]
  });

  const produtos = produtosEncontrados.map((produto) => produto.toJSON());

  res.render('produtos', { titulo: 'Produtos', produtos });
});

// Formulário de cadastro
router.get('/produtos/cadastrar', async (req, res) => {
  const categorias = await Categoria.findAll({
    order: [['nome', 'ASC']],
    raw: true
  });

  const ingredientes = await Ingrediente.findAll({
    order: [['nome', 'ASC']],
    raw: true
  });

  res.render('cadastrarProduto', { titulo: 'Novo produto', categorias, ingredientes });
});

// Salvar novo produto
router.post('/produtos', async (req, res) => {
  const nome = req.body.nome;
  const preco = req.body.preco;
  const descricao = req.body.descricao;
  const categoriaId = req.body.categoriaId;
  const ingredientesIds = [].concat(req.body.ingredientes || []);

  const produto = await Produto.create({
    nome: nome,
    preco: preco,
    descricao: descricao,
    categoriaId: categoriaId || null
  });

  await produto.setIngredientes(ingredientesIds);

  res.redirect('/produtos');
});

// Formulário de edição
router.get('/produtos/:id/editar', async (req, res) => {
  const id = req.params.id;

  const produtoEncontrado = await Produto.findByPk(id, {
    include: [{ model: Ingrediente, as: 'ingredientes' }]
  });

  if (!produtoEncontrado) {
    return res.redirect('/produtos');
  }

  const produto = produtoEncontrado.toJSON();

  const categorias = await Categoria.findAll({
    order: [['nome', 'ASC']],
    raw: true
  });

  const todosIngredientes = await Ingrediente.findAll({
    order: [['nome', 'ASC']],
    raw: true
  });

  const idsDoProduto = produto.ingredientes.map((ingrediente) => ingrediente.id);

  const ingredientes = todosIngredientes.map((ingrediente) => {
    return {
      ...ingrediente,
      selecionado: idsDoProduto.includes(ingrediente.id)
    };
  });

  res.render('editarProduto', { titulo: 'Editar produto', produto, categorias, ingredientes });
});

// Salvar edição
router.put('/produtos/:id', async (req, res) => {
  const id = req.params.id;
  const nome = req.body.nome;
  const preco = req.body.preco;
  const descricao = req.body.descricao;
  const categoriaId = req.body.categoriaId;
  const ingredientesIds = [].concat(req.body.ingredientes || []);

  const produto = await Produto.findByPk(id);

  if (produto) {
    produto.nome = nome;
    produto.preco = preco;
    produto.descricao = descricao;
    produto.categoriaId = categoriaId || null;
    await produto.save();

    await produto.setIngredientes(ingredientesIds);
  }

  res.redirect('/produtos');
});

// Excluir
router.delete('/produtos/:id', async (req, res) => {
  const id = req.params.id;

  const produto = await Produto.findByPk(id);

  if (produto) {
    await produto.destroy();
  }

  res.redirect('/produtos');
});


//clientes

router.get('/clientes', async (req, res) => {
  const clientes = await Cliente.findAll({
    order: [['nome', 'ASC']],
    raw: true
  });

  res.render('clientes', { titulo: 'Clientes', clientes });
});


router.get('/clientes/cadastrar', (req, res) => {
  res.render('cadastrarCliente', { titulo: 'Novo cliente' });
});


router.post('/clientes', async (req, res) => {
  const nome = req.body.nome;
  const telefone = req.body.telefone;
  const email = req.body.email;

  await Cliente.create({
    nome: nome,
    telefone: telefone,
    email: email
  });

  res.redirect('/clientes');
});

router.get('/clientes/:id/editar', async (req, res) => {
  const id = req.params.id;

  const cliente = await Cliente.findByPk(id, { raw: true });

  if (!cliente) {
    return res.redirect('/clientes');
  }

  res.render('editarCliente', { titulo: 'Editar cliente', cliente });
});

router.put('/clientes/:id', async (req, res) => {
  const id = req.params.id;
  const nome = req.body.nome;
  const telefone = req.body.telefone;
  const email = req.body.email;

  const cliente = await Cliente.findByPk(id);

  if (cliente) {
    cliente.nome = nome;
    cliente.telefone = telefone;
    cliente.email = email;
    await cliente.save();
  }

  res.redirect('/clientes');
});


router.delete('/clientes/:id', async (req, res) => {
  const id = req.params.id;

  const cliente = await Cliente.findByPk(id);

  if (cliente) {
    await cliente.destroy();
  }

  res.redirect('/clientes');
});

// INGREDIENTES

// Listar (mostrando em quais produtos cada ingrediente é usado)
router.get('/ingredientes', async (req, res) => {
  const ingredientesEncontrados = await Ingrediente.findAll({
    include: [{ model: Produto, as: 'produtos' }],
    order: [['nome', 'ASC']]
  });

  const ingredientes = ingredientesEncontrados.map((ingrediente) => ingrediente.toJSON());

  res.render('ingredientes', { titulo: 'Ingredientes', ingredientes });
});

// Formulário de cadastro
router.get('/ingredientes/cadastrar', (req, res) => {
  res.render('cadastrarIngrediente', { titulo: 'Novo ingrediente' });
});

// Salvar novo ingrediente
router.post('/ingredientes', async (req, res) => {
  const nome = req.body.nome;
  const unidadeMedida = req.body.unidadeMedida;
  const quantidadeEstoque = req.body.quantidadeEstoque;

  await Ingrediente.create({
    nome: nome,
    unidadeMedida: unidadeMedida,
    quantidadeEstoque: quantidadeEstoque || 0
  });

  res.redirect('/ingredientes');
});

// Formulário de edição
router.get('/ingredientes/:id/editar', async (req, res) => {
  const id = req.params.id;

  const ingrediente = await Ingrediente.findByPk(id, { raw: true });

  if (!ingrediente) {
    return res.redirect('/ingredientes');
  }

  res.render('editarIngrediente', { titulo: 'Editar ingrediente', ingrediente });
});

// Salvar edição
router.put('/ingredientes/:id', async (req, res) => {
  const id = req.params.id;
  const nome = req.body.nome;
  const unidadeMedida = req.body.unidadeMedida;
  const quantidadeEstoque = req.body.quantidadeEstoque;

  const ingrediente = await Ingrediente.findByPk(id);

  if (ingrediente) {
    ingrediente.nome = nome;
    ingrediente.unidadeMedida = unidadeMedida;
    ingrediente.quantidadeEstoque = quantidadeEstoque || 0;
    await ingrediente.save();
  }

  res.redirect('/ingredientes');
});

// Excluir
router.delete('/ingredientes/:id', async (req, res) => {
  const id = req.params.id;

  const ingrediente = await Ingrediente.findByPk(id);

  if (ingrediente) {
    await ingrediente.destroy();
  }

  res.redirect('/ingredientes');
});

// PEDIDOS 

// Soma os preços dos produtos escolhidos
async function calcularValorTotal(produtosIds) {
  if (produtosIds.length === 0) {
    return 0;
  }

  const produtos = await Produto.findAll({
    where: { id: produtosIds },
    raw: true
  });

  const total = produtos.reduce((soma, produto) => soma + produto.preco, 0);

  return Number(total.toFixed(2));
}

// Listar (com cliente e produtos)
router.get('/pedidos', async (req, res) => {
  const pedidosEncontrados = await Pedido.findAll({
    include: [
      { model: Cliente, as: 'cliente' },
      { model: Produto, as: 'produtos' }
    ],
    order: [['data', 'DESC'], ['id', 'DESC']]
  });

  const pedidos = pedidosEncontrados.map((pedido) => pedido.toJSON());

  res.render('pedidos', { titulo: 'Pedidos', pedidos });
});

// Formulário de cadastro
router.get('/pedidos/cadastrar', async (req, res) => {
  const clientes = await Cliente.findAll({
    order: [['nome', 'ASC']],
    raw: true
  });

  const produtos = await Produto.findAll({
    order: [['nome', 'ASC']],
    raw: true
  });

  const hoje = new Date().toLocaleDateString('en-CA');

  res.render('cadastrarPedido', { titulo: 'Novo pedido', clientes, produtos, hoje });
});

// Salvar novo pedido
router.post('/pedidos', async (req, res) => {
  const clienteId = req.body.clienteId;
  const data = req.body.data;
  const status = req.body.status;
  const produtosIds = [].concat(req.body.produtos || []);

  const valorTotal = await calcularValorTotal(produtosIds);

  const pedido = await Pedido.create({
    clienteId: clienteId || null,
    data: data,
    status: status,
    valorTotal: valorTotal
  });

  await pedido.setProdutos(produtosIds);

  res.redirect('/pedidos');
});

// Formulário de edição
router.get('/pedidos/:id/editar', async (req, res) => {
  const id = req.params.id;

  const pedidoEncontrado = await Pedido.findByPk(id, {
    include: [{ model: Produto, as: 'produtos' }]
  });

  if (!pedidoEncontrado) {
    return res.redirect('/pedidos');
  }

  const pedido = pedidoEncontrado.toJSON();

  const clientes = await Cliente.findAll({
    order: [['nome', 'ASC']],
    raw: true
  });

  const todosProdutos = await Produto.findAll({
    order: [['nome', 'ASC']],
    raw: true
  });

  const idsDoPedido = pedido.produtos.map((produto) => produto.id);

  const produtos = todosProdutos.map((produto) => {
    return {
      ...produto,
      selecionado: idsDoPedido.includes(produto.id)
    };
  });

  res.render('editarPedido', { titulo: 'Editar pedido', pedido, clientes, produtos });
});

// Salvar edição
router.put('/pedidos/:id', async (req, res) => {
  const id = req.params.id;
  const clienteId = req.body.clienteId;
  const data = req.body.data;
  const status = req.body.status;
  const produtosIds = [].concat(req.body.produtos || []);

  const pedido = await Pedido.findByPk(id);

  if (pedido) {
    pedido.clienteId = clienteId || null;
    pedido.data = data;
    pedido.status = status;
    pedido.valorTotal = await calcularValorTotal(produtosIds);
    await pedido.save();

    await pedido.setProdutos(produtosIds);
  }

  res.redirect('/pedidos');
});

// Excluir
router.delete('/pedidos/:id', async (req, res) => {
  const id = req.params.id;

  const pedido = await Pedido.findByPk(id);

  if (pedido) {
    await pedido.destroy();
  }

  res.redirect('/pedidos');
});

module.exports = router;
