const { AppleProvider, DeezerProvider, VirtualProvider } = require("../providers");

// Erreur métier : le fournisseur demandé n'existe pas
class FournisseurInconnuError extends Error {}

class MusiqueService {
  constructor() {
    this.providers = new Map([
      ["apple", new AppleProvider()],
      ["deezer", new DeezerProvider()],
      ["virtuel", new VirtualProvider()],
    ]);
  }

  async getTop10(nomProvider) {
    //cherche le nom dans sa liste
    const provider = this.providers.get(nomProvider);

    if (!provider) {
      throw new FournisseurInconnuError("Fournisseur inconnu : " + nomProvider);
    }

    // await attend la promesse ; le résultat est un TABLEAU d'objets
    // { rang, titre, artiste, image }
    //chercher les donness correspondants dans providers
    return await provider.getTop10();
  }
}

module.exports = { MusiqueService, FournisseurInconnuError };