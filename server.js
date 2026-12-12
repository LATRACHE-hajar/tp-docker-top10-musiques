const express = require("express"); 
const path = require("path");    
const app = express(); //On cree l'application serveur

const URL_APPLE =
  "https://rss.marketingtools.apple.com/api/v2/us/music/most-played/10/songs.json";

app.use(express.static(path.join(__dirname, "public")));


//res : la reponse qu'on va renvoyer AU navigateur
app.get("/api/musiques", async (req, res) => {
  try {
    // fetch(URL) envoie un GET a Apple
    // await met cette fonction en pause jusqu'a la reponse d'Applepuis la stock dans objet "Response"
    const response = await fetch(URL_APPLE);
    if (!response.ok) {
      return res
        .status(502)
        .json({ message: "Apple a répondu avec une erreur : " + response.status });
    }

    // response.json() : lit le corps de la reponse d'Apple Json et le convertit en objet JavaScript
    // elle retourne aussi une promesse, donc un deuxième "await"
    const donnees = await response.json();

    // "donnees" est maintenant un objet : { feed: { results: [ {...}, ... ] } }
    // .map() parcourt le tableau "results" et construit un NOUVEAU tableau avec seulement ce dont on a besoin
    const musiques = donnees.feed.results.map((m, index) => ({
      rang: index + 1,
      image: m.artworkUrl100,
      titre: m.name,
      artiste: m.artistName,
    }));

    // res.json(...) : ENVOIE la réponse au navigateur et concertit le tableau JavaScript "musiques" en texte JSON
    res.json(musiques);
  } catch (erreur) {
    console.error("Erreur côté serveur :", erreur);
    res.status(500).json({ message: "Erreur serveur : " + erreur.message });
  }
});

// Demarre le serveur sur le port 3000 
app.listen(3000, () => console.log("Serveur démarré sur le port 3000"));