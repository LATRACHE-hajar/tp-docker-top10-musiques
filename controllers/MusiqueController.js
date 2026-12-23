// Rôle : lire la requête, appeler le service, répondre au navigateur.
// Elle ne contient AUCUNE logique métier.
const { FournisseurInconnuError } = require("../services/MusiqueService");

class MusiqueController {
  constructor(service) {
    this.service = service; // le contrôleur utilise le service
  }

  getTop10 = async (req, res) => {
    try {
      // req.params.provider = ARGUMENT d'URL (un texte, ex. "apple")
      //1 lit le nom dans l'adresse
      const nom = req.params.provider;

      //2 demande la liste au service
      // musiques = TABLEAU d'objets
      const musiques = await this.service.getTop10(nom);

      //La liste revient du fournisseur au service, puis au contrôleur
      // res.json ENVOIE la réponse : TABLEAU converti en texte JSON
      res.json(musiques);
    } catch (erreur) {
      // Le contrôleur TRADUIT l'erreur métier en code HTTP :
      // fournisseur inconnu -> 404 ; autre erreur (API, réseau, fichier) -> 502
      const code = erreur instanceof FournisseurInconnuError ? 404 : 502;
      // On envoie un OBJET { message }, converti en texte JSON
      res.status(code).json({ message: erreur.message });
    }
  };
}

module.exports = MusiqueController;
