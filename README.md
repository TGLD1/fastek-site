# Site des applications FASTEK

Site statique (HTML, CSS et un script) hébergé sur Netlify : catalogue des applications, pages de téléchargement de **FastNotea** (élèves) et **NoteaTrick** (professeurs), pages légales, guides pratiques et statistiques publiques.

## Publier le site
1. Place les deux applications signées dans `assets/` : `FastNotea.apk` et `NoteaTrick.apk` (avec leurs fichiers `.sha256` si disponibles).
2. Déploie le dossier `site-apps` sur Netlify.
   - Déploiement relié au dépôt (répertoire de base `site-apps`, publication `.`) : la commande de `netlify.toml` renseigne toute seule l'adresse du site et le code des statistiques.
   - Déploiement manuel par glisser-déposer : remplace d'abord les deux repères, dans le dossier du site :
     `sed -i "s|__SITE_URL__|https://ADRESSE-DU-SITE|g;s|__GOATCOUNTER__|CODE|g" index.html */*.html sitemap.xml robots.txt site.js`

## Statistiques publiques (visites et téléchargements)
Le comptage utilise GoatCounter (gratuit, sans cookie, anonyme).
1. Créer un compte sur goatcounter.com : le code choisi donne l'adresse `CODE.goatcounter.com`.
2. Dans Réglages de GoatCounter, cocher « Allow adding visitor counts on websites » (compteurs publics) et, si voulu, « Allow public view » (tableau de bord public).
3. Renseigner le code : variable d'environnement Netlify `GOATCOUNTER_CODE` (déploiement relié au dépôt) ou la commande `sed` ci-dessus.
Sans code, aucun script de suivi n'est chargé et les compteurs restent masqués. Les téléchargements comptés sont les appuis sur les boutons « Télécharger ».

## Référencement
Titres et descriptions uniques, adresses canoniques, balises de partage (Open Graph, Twitter), données structurées schema.org (organisation, application, article, questions fréquentes), `sitemap.xml`, `robots.txt`, icônes et manifeste. Les fichiers `.apk` ne sont pas indexés (en-tête `X-Robots-Tag`).
Après publication : ajouter le site à Google Search Console, envoyer `/sitemap.xml` et demander l'indexation de l'accueil et des deux pages d'application.

## Ancienne adresse
`/notea/…` redirige définitivement vers `/fastnotea/…` (fichier `_redirects`).
