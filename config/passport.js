const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const bcrypt = require('bcrypt');
const Perfil = require('../models/perfil.model');

const Usuario = require('../models/usuario.model');

passport.use(
  new LocalStrategy(
    {
      usernameField: 'email',
      passwordField: 'senha'
    },
    async (email, senha, done) => {
      try {
        const usuario = await Usuario.findOne({
          where: { email: email.trim().toLowerCase() }
        });

        if (!usuario) {
          return done(null, false, { message: 'Usuário não encontrado' });
        }

        const senhaValida = await bcrypt.compare(senha, usuario.senha);

        if (!senhaValida) {
          return done(null, false, { message: 'Senha incorreta' });
        }

        return done(null, usuario);
      } catch (erro) {
        return done(erro);
      }
    }
  )
);

passport.serializeUser((usuario, done) => {
  done(null, usuario.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const usuario = await Usuario.findByPk(id, {
      attributes: ['id', 'nome', 'email'],
      include: [{ model: Perfil, as: 'perfil', attributes: ['cargo'] }]
    });

    if (!usuario) {
      return done(null, false);
    }

    done(null, {
      id: usuario.id,
      nome: usuario.nome,
      email: usuario.email,
      cargo: usuario.perfil ? usuario.perfil.cargo : null
    });
  } catch (erro) {
    done(erro);
  }
});

module.exports = passport;