const express = require("express");

const creerRouteur = (controller) => {
  const router = express.Router();

  // GET /api/musiques/:provider (le préfixe /api/musiques est ajouté dans server.js)
  router.get("/:provider", controller.getTop10);

  return router;
};

module.exports = creerRouteur;