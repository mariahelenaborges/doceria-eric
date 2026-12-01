const express = require('express');
const router = express.Router();

const Categoria = require('../models/categoria.model');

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

module.exports = router;
