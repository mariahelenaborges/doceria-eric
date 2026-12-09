function permitirCargos(...cargosPermitidos) {
  return (req, res, next) => {
    const cargoDoUsuario = req.user ? req.user.cargo : null;

    if (cargosPermitidos.includes(cargoDoUsuario)) {
      return next();
    }

    res.status(403).render('acessoNegado', { titulo: 'Acesso negado' });
  };
}

module.exports = { permitirCargos };
