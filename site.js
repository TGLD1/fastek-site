/* FASTEK — script commun du site : statistiques anonymes (GoatCounter), compteurs publics, téléchargements. */
(function () {
  "use strict";
  // Code GoatCounter du site : renseigné au déploiement (voir README). Tant qu'il est absent, aucune statistique n'est collectée.
  var CODE = "__GOATCOUNTER__";
  var actif = CODE && CODE.indexOf("__") !== 0;

  if (actif) {
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://gc.zgo.at/count.js";
    s.setAttribute("data-goatcounter", "https://" + CODE + ".goatcounter.com/count");
    document.head.appendChild(s);
  }

  function compteur(nom) {
    return fetch("https://" + CODE + ".goatcounter.com/counter/" + encodeURIComponent(nom) + ".json")
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { return j && j.count ? String(j.count) : null; })
      .catch(function () { return null; });
  }

  function taille(octets) {
    return (octets / 1048576).toFixed(1).replace(".", ",") + " Mo";
  }

  document.addEventListener("DOMContentLoaded", function () {
    // 1. Boutons de téléchargement : taille, date, somme de contrôle ; « Bientôt disponible » si le fichier n'est pas encore publié.
    document.querySelectorAll(".telecharger[data-fichier]").forEach(function (bouton) {
      var infos = document.getElementById("infos");
      fetch(bouton.getAttribute("href"), { method: "HEAD" })
        .then(function (r) {
          if (!r.ok) throw new Error("absent");
          var octets = parseInt(r.headers.get("content-length") || "0", 10);
          var date = r.headers.get("last-modified");
          var morceaux = [];
          if (date) morceaux.push("mise à jour le " + new Date(date).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" }));
          if (octets) morceaux.push(taille(octets));
          morceaux.push("Android 7 ou plus");
          if (infos) infos.textContent = morceaux.join(" · ");
          var empreinte = document.getElementById("empreinte");
          if (empreinte) {
            fetch(bouton.getAttribute("href") + ".sha256", { method: "HEAD" })
              .then(function (e) { if (e.ok) empreinte.hidden = false; })
              .catch(function () {});
          }
        })
        .catch(function () {
          bouton.textContent = "Bientôt disponible";
          bouton.removeAttribute("download");
          bouton.setAttribute("aria-disabled", "true");
          bouton.classList.add("inactif");
          if (infos) infos.textContent = "Le fichier sera publié très bientôt.";
        });

      // 2. Comptage anonyme des téléchargements (appuis sur le bouton).
      bouton.addEventListener("click", function () {
        if (!actif || bouton.classList.contains("inactif")) return;
        var app = bouton.getAttribute("data-app");
        if (window.goatcounter && window.goatcounter.count) {
          window.goatcounter.count({ path: "telechargement-" + app, title: "Téléchargement " + app, event: true });
        }
      });
    });

    // 3. Compteurs publics (pied de page et page « Statistiques »).
    var elements = document.querySelectorAll("[data-compteur]");
    if (!elements.length) return;
    if (!actif) {
      var message = document.getElementById("stat-message");
      if (message) message.textContent = "Les compteurs s'afficheront dès que le suivi des statistiques sera activé.";
      return;
    }
    var tableau = document.getElementById("tableau-public");
    if (tableau) { tableau.href = "https://" + CODE + ".goatcounter.com"; tableau.hidden = false; }
    var cache = {};
    elements.forEach(function (el) {
      var nom = el.getAttribute("data-compteur");
      cache[nom] = cache[nom] || compteur(nom);
      cache[nom].then(function (valeur) {
        if (!valeur) return;
        el.textContent = valeur;
        var pied = document.getElementById("compteurs");
        if (pied) pied.hidden = false;
        var message = document.getElementById("stat-message");
        if (message) message.hidden = true;
      });
    });
  });
})();
