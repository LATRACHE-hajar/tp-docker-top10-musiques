const fs = require("fs").promises;
const path = require("path");

// Pochette générée localement (carré coloré + rang), pour le fournisseur virtuel
const pochette = (n) =>
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60">` +
      `<rect width="60" height="60" fill="hsl(${n * 36}, 60%, 55%)"/>` +
      `<text x="30" y="38" font-size="24" text-anchor="middle" fill="white">${n}</text></svg>`
  );

class Provider {
  constructor(nom, url) {
    this.nom = nom;
    this.url = url;
  }

  async recupererDonnees() {
    // response = objet "Response" 
    const response = await fetch(this.url); //this veut dire « l'objet qui est en train de travailler ».
    if (!response.ok) {
      throw new Error(this.nom + " a répondu avec le code " + response.status);
    }
    // response.json() convertit le texte JSON reçu en OBJET JavaScript
    return await response.json();
  }

  // transformer l'objet en tableau (à redéfinir dans chaque sous-classe)
  transformer(donnees) {
    throw new Error("À redéfinir dans la sous-classe");
  }

  // Méthode commune à tous les fournisseurs
  async getTop10() {
    //this.recupererDonnees() exécute la version de la SOUS-CLASSE si elle existe
    const donnees = await this.recupererDonnees(); 
    return this.transformer(donnees);              
  }
}

// AppleProvider
class AppleProvider extends Provider {
  constructor() {
    super("Apple", "https://rss.marketingtools.apple.com/api/v2/us/music/most-played/10/songs.json");
  }

  transformer(donnees) {
    // donnees = OBJET { feed: { results: [...] } } ; results = TABLEAU
    return donnees.feed.results.map((m, i) => ({
      rang: i + 1,
      titre: m.name,
      artiste: m.artistName,
      image: m.artworkUrl100,
    }));
  }
}

// DeezerProvider
class DeezerProvider extends Provider {
  constructor() {
    super("Deezer", "https://api.deezer.com/chart/0/tracks?limit=10");
  }

  transformer(donnees) {
    // donnees = OBJET { data: [...] } ; data = TABLEAU
    return donnees.data.map((m, i) => ({
      rang: i + 1,
      titre: m.title,
      artiste: m.artist.name,
      image: m.album.cover_medium,
    }));
  }
}

// VirtualProvider (fournisseur VIRTUEL / simulé)
class VirtualProvider extends Provider {
  constructor() {
    super("Virtuel", null); 
    this.fichier = path.join(__dirname, "virtuel.json");
  }

  // REDÉFINITION : au lieu d'un fetch, on lit un fichier local
  async recupererDonnees() {
    // Simule le temps de réponse d'un vrai fournisseur (500 ms).
    // new Promise(...) crée une PROMESSE qui se résout après 500 ms ; await l'attend.
    await new Promise((resolve) => setTimeout(resolve, 500));

    // fs.readFile retourne une PROMESSE ; après await, "texte" est une chaîne
    // de caractères : le TEXTE JSON contenu dans le fichier
    const texte = await fs.readFile(this.fichier, "utf-8");

    // JSON.parse CONVERTIT ce texte JSON en OBJET JavaScript { morceaux: [...] }
    return JSON.parse(texte);
  }

  transformer(donnees) {
    // donnees = OBJET { morceaux: [...] } ; morceaux = TABLEAU
    // map() crée le TABLEAU au même format commun que les autres fournisseurs
    return donnees.morceaux.map((m, i) => ({
      rang: i + 1,
      titre: m.titre,
      artiste: m.chanteur,
      image: pochette(i + 1),
    }));
  }
}

module.exports = { AppleProvider, DeezerProvider, VirtualProvider };