const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');

const passport = require('../config/passport');
const Usuario = require('../models/usuario.model');
const { naoAutenticado } = require('../middlewares/auth');
const { CARGOS } = require('../config/cargos');

const cargosCadastraveis = [CARGOS.CONFEITEIRO, CARGOS.ATENDENTE];

router.get('/login', naoAutenticado, (req, res) => {
  res.render('login', {
    titulo: 'Login',
    sucesso: req.query.cadastrado ? 'Cadastro realizado! Faça login.' : null
  });
});


router.post('/login', (req, res, next) => {
  passport.authenticate('local', (erro, usuario) => {
    if (erro) {
      return next(erro);
    }

    if (!usuario) {
      return res.render('login', {
        titulo: 'Login',
        erro: 'Email ou senha inválidos'
      });
    }

    req.login(usuario, (erro) => {
      if (erro) {
        return next(erro);
      }

      return res.redirect('/');
    });
  })(req, res, next);
});


router.get('/cadastro', naoAutenticado, (req, res) => {
  res.render('cadastro', { titulo: 'Cadastro', cargos: 
    cargosCadastraveis });  
  });

router.post('/cadastro', naoAutenticado, async (req, res) => {
  const nome = req.body.nome;
  const email = req.body.email.trim().toLowerCase();
  const senha = req.body.senha;
  const telefone = req.body.telefone;
  const cargo = req.body.cargo;

  const dados = { nome, email, telefone, cargo };
  
  try {
    if (!cargosCadastraveis.includes(cargo)) {
      return res.render('cadastro', {
        titulo: 'Cadastro',
        erro: 'Escolha um cargo válido',
        dados: dados,
        cargos: cargosCadastraveis
      });
    }

    const emailJaExiste = await Usuario.findOne({ where: { email: email } });
    if (emailJaExiste) {
      return res.render('cadastro', {
        titulo: 'Cadastro',
        erro: 'Este e-mail já está cadastrado',
        dados: dados,
        cargos: cargosCadastraveis
      });
    }

    const senhaHash = await bcrypt.hash(senha, 10);

    const usuario = await Usuario.create({
      nome: nome,
      email: email,
      senha: senhaHash
    });

    await usuario.createPerfil({
      telefone: telefone,
      cargo: cargo
    });

    res.redirect('/login?cadastrado=1');
  } catch (erro) {
    console.error('Erro no cadastro:', erro);

    res.render('cadastro', {
      titulo: 'Cadastro',
      erro: 'Não foi possível concluir o cadastro. Tente novamente.',
      dados: dados, cargos: cargosCadastraveis
    });
  }
    });


router.post('/logout', (req, res, next) => {
  req.logout((erro) => {
    if (erro) {
      return next(erro);
    }

    req.session.destroy((erro) => {
      if (erro) {
        return next(erro);
      }

      res.clearCookie('sid');
      res.redirect('/login');
    });
  });
});

module.exports = router;