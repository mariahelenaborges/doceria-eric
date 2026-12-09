require('dotenv').config();

const express = require('express');
const exphbs = require('express-handlebars');
const methodOverride = require('method-override');
const sequelize = require('./config/bd');

require('./models/relacionamentosModels');

const session = require('express-session');
const sessionStore = require('./config/bdSessao');
const passport = require('./config/passport');
const { PERMISSOES } = require('./config/cargos');

const app = express();


app.use(methodOverride('_method'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());


app.engine('handlebars', exphbs.engine({
  defaultLayout: 'main',
  helpers: {
    eq: function (v1, v2) {
      return v1 == v2;
    },
        moeda: function (valor) {
      return Number(valor).toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
      });
    },
    dataBR: function (data) {
      if (!data) {
        return '';
      }
      const [ano, mes, dia] = String(data).split('-');
      return `${dia}/${mes}/${ano}`;
     } }
  }
));
app.set('view engine', 'handlebars');


app.use(session({
  name: 'sid',
  store: sessionStore,
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    maxAge: 1000 * 60 * 60 * 24,
    sameSite: 'lax'
  }
}));


app.use(passport.initialize());
app.use(passport.session());


// Deixa o usuário logado e as permissões disponíveis em todas as views
app.use((req, res, next) => {
  res.locals.usuario = req.user || null;

  const pode = {};

  if (req.user) {
    Object.keys(PERMISSOES).forEach((modulo) => {
      pode[modulo] = PERMISSOES[modulo].includes(req.user.cargo);
    });
  }

  res.locals.pode = pode;
  next();
});

// Rotas (a api e a autenticação vêm ANTES das protegidas)
app.use('/api', require('./routes/api'));
app.use('/', require('./routes/auth'));
app.use('/', require('./routes/index'));

async function conectarBD() {
  try {
    await sequelize.sync();
    console.log('Conexão com o banco de dados estabelecida com sucesso!');
  } catch (erro) {
    console.error('Erro ao conectar:', erro);
  }
}

conectarBD();

app.listen(3000, () => {
  console.log('Servidor executando em http://localhost:3000');
});