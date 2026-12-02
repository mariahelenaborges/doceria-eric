const express = require('express');
const router = express.Router();

const Categoria = require('../models/categoria.model');
const Produto = require('../models/produto.model');
const Cliente = require('../models/cliente.model');


const { autenticado } = require('../middlewares/auth');

router.use(autenticado);

router.get('/', (req, res) => {
  res.render('home', { titulo: 'Início' });
});
//lista os produtos e etc
router.get('/categorias', async (req, res) => {
  const categorias = await Categoria.findAll({
    order: [['nome', 'ASC']],
    raw: true
  });

  res.render('categorias', { titulo: 'Categorias', categorias });
});
//so mostra o forms
router.get('/categorias/cadastrar', (req, res) => {
  res.render('cadastrarCategoria', { titulo: 'Nova categoria' });
});
//salva uma nova
router.post('/categorias', async (req, res) => {
  const nome = req.body.nome;
  const descricao = req.body.descricao;

  await Categoria.create({
    nome: nome,
    descricao: descricao
  });

  res.redirect('/categorias');
});
// o form ja ta preenchido aq
router.get('/categorias/:id/editar', async (req, res) => {
  const id = req.params.id;

  const categoria = await Categoria.findByPk(id, { raw: true });

  if (!categoria) {
    return res.redirect('/categorias');
  }

  res.render('editarCategoria', { titulo: 'Editar categoria', categoria });
});
//permite salvar e editar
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

//crud de produtos


router.get('/produtos', async (req, res) => {
  const produtos = await Produto.findAll({
    include: [{ model: Categoria, as: 'categoria' }],
    order: [['nome', 'ASC']],
    raw: true,
    nest: true
  });

  res.render('produtos', { titulo: 'Produtos', produtos });
});


router.get('/produtos/cadastrar', async (req, res) => {
  const categorias = await Categoria.findAll({
    order: [['nome', 'ASC']],
    raw: true
  });

  res.render('cadastrarProduto', { titulo: 'Novo produto', categorias });
});


router.post('/produtos', async (req, res) => {
  const nome = req.body.nome;
  const preco = req.body.preco;
  const descricao = req.body.descricao;
  const categoriaId = req.body.categoriaId;

  await Produto.create({
    nome: nome,
    preco: preco,
    descricao: descricao,
    categoriaId: categoriaId || null
  });

  res.redirect('/produtos');
});


router.get('/produtos/:id/editar', async (req, res) => {
  const id = req.params.id;

  const produto = await Produto.findByPk(id, { raw: true });

  if (!produto) {
    return res.redirect('/produtos');
  }

  const categorias = await Categoria.findAll({
    order: [['nome', 'ASC']],
    raw: true
  });

  res.render('editarProduto', { titulo: 'Editar produto', produto, categorias });
});


router.put('/produtos/:id', async (req, res) => {
  const id = req.params.id;
  const nome = req.body.nome;
  const preco = req.body.preco;
  const descricao = req.body.descricao;
  const categoriaId = req.body.categoriaId;

  const produto = await Produto.findByPk(id);

  if (produto) {
    produto.nome = nome;
    produto.preco = preco;
    produto.descricao = descricao;
    produto.categoriaId = categoriaId || null;
    await produto.save();
  }

  res.redirect('/produtos');
});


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
module.exports = router;
