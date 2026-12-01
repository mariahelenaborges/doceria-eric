const express = require('express');
const router = express.Router();

const Categoria = require('../models/categoria.model');
const Produto = require('../models/produto.model');
const Cliente = require('../models/cliente.model');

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

module.exports = router;
