const express = require("express");
const path = require("path");
const { MusiqueService } = require("./services/MusiqueService");
const MusiqueController = require("./controllers/MusiqueController");
const creerRouteur = require("./routes/musiqueRoutes");

const app = express();
app.use(express.static(path.join(__dirname, "public"))); // sert index.html

// On assemble les couches : service -> contrôleur -> route
const service = new MusiqueService();
const controller = new MusiqueController(service);
app.use("/api/musiques", creerRouteur(controller));

app.listen(3000, () => console.log("Serveur démarré sur le port 3000"));