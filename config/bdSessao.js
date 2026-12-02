const session = require('express-session');
const SQLiteStore = require('connect-sqlite3')(session);

const sessionStore = new SQLiteStore({ //cria um armaznamenti 
  db: 'sessions.sqlite',
  dir: './' //sessoes na raiz do projto
});

module.exports = sessionStore;
//em geral ele define onde as sessoes de login ficam