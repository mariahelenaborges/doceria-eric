const express = require('express');
const cors = require('cors');
const router = express.Router();

const Produto = require('../models/produto.model');
const Categoria = require('../models/categoria.model');

router.use(cors({ origin: 'http://localhost:5173' }));

router.get('/produtos', async (req, res) => {
  try {
    const produtos = await Produto.findAll({
      attributes: ['id', 'nome', 'preco', 'descricao'],
      include: [{ model: Categoria, as: 'categoria', attributes: ['nome'] }],
      order: [['nome', 'ASC']]
    });

    res.json(produtos);
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: 'Erro ao buscar produtos' });
  }
});

module.exports = router;