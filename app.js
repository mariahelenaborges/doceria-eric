require('dotenv').config(); //carrega o env

const express = require('express');
const exphbs = require('express-handlebars');
const methodOverride = require('method-override'); //esses 3 importam framework
const sequelize = require('./config/bd');

require('./models/relacionamentosModels');

const session = require('express-session');
const sessionStore = require('./config/bdSessao');
const passport = require('./config/passport');
//o login ja fica registrado p n dr dnv
const app = express();

//registra os midlewares q botamos antes
app.use(methodOverride('_method')); //html - get e post ent permite put e delete
app.use(express.urlencoded({ extended: true })); //faz o coneudo dos forms aparecerem req.body
app.use(express.json());


app.engine('handlebars', exphbs.engine({
  defaultLayout: 'main',
  helpers: { //compara os valores p moeda
    eq: function (v1, v2) {
      return v1 == v2;
    },
    moeda: function (valor) {
      return Number(valor).toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
      });
    }
  }
}));
app.set('view engine', 'handlebars');
//configura a parte q deixa o user cadastrado em tds as tela

app.use(session({
  name: 'sid', //nome do cookie:3
  store: sessionStore,
  secret: process.env.SESSION_SECRET,
  resave: false, //se uma sessao n mudou, n regrava
  saveUninitialized: false, //n cria sessao de qm n fez login ainda
  cookie: {
    httpOnly: true, //js n le o cookie, facilita segurnaca
    maxAge: 1000 * 60 * 60 * 24, //24h (lembrandi, ta tudo em milissegundos)
    sameSite: 'lax' //evita q otras requisiçoes atraoaplhem
  }
}));


app.use(passport.initialize());
app.use(passport.session());
//inicializa o passaporte, depois pq dpeende do session

app.use((req, res, next) => {
  res.locals.usuario = req.user || null;
  next(); //libera p prox passo
});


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