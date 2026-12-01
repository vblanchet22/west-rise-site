# West Rise Academy — site vitrine

Site statique, HTML/CSS/JS, sans framework et sans dépendance externe.
Aucune étape de compilation : le dossier se dépose tel quel sur Netlify.

## Mise en ligne sur Netlify

1. Aller sur [app.netlify.com/drop](https://app.netlify.com/drop)
2. Glisser-déposer **le dossier entier** (pas les fichiers un par un, sinon les
   chemins vers `css/`, `img/` et `video/` sont cassés)
3. Le site est en ligne sur une adresse en `.netlify.app`

**Étape à ne pas oublier après le premier déploiement :**
Site configuration › Forms › Form notifications → ajouter une notification
par e-mail vers `wra_coaching@proton.me`, **pour les deux formulaires** :
`contact` et `commande`. Sans ça, les demandes restent dans le tableau de
bord Netlify et personne ne les voit.

Le plan gratuit accepte 100 envois de formulaire par mois.

## Structure

```
index.html              Accueil (bannière vidéo)
academie.html           Histoire + Stella + frise du parcours
tarifs.html             Formules, infos pratiques, FAQ
photos.html             Médias : 6 photos + 3 vidéos, filtres et visionneuse
boutique.html           Boutique : pack complet, sweat, k-way — commande par message
partenaires.html        Les 3 partenaires
contact.html            Formulaire Netlify + appel + WhatsApp
merci.html              Confirmation d'envoi
mentions-legales.html   Obligatoire (LCEN)
confidentialite.html    RGPD
404.html
css/style.css           Feuille unique, jetons de design en tête
js/main.js              Toutes les animations
fonts/                  Montserrat + Graduate auto-hébergées
img/ · video/
_headers                Sécurité + cache (spécifique Netlify)
robots.txt · sitemap.xml
```

## Animations en place

Préchargeur avec barre de progression · rideau de transition entre les pages ·
curseur personnalisé qui grossit sur les éléments cliquables · titres révélés
lettre par lettre · apparitions au défilement avec décalage · parallaxe sur la
bannière · bandeau doré défilant · frise du parcours à défilement horizontal ·
compteur animé · boutons magnétiques · galerie filtrable avec visionneuse au
clavier · accordéon FAQ · barre de progression de lecture · grain animé.

Tout est neutralisé automatiquement si le visiteur a activé « réduire les
animations » dans son système. Le curseur personnalisé et la vidéo sont
désactivés sur mobile.

## Ce qui reste à faire

### Bloquant avant mise en ligne

- [x] ~~Prix des formules~~ — 70 € la séance, 180 €/mois l'abonnement,
      290 €/mois la formule Performance.
- [ ] **Liens des réseaux sociaux** : Instagram et TikTok pointent pour
      l'instant vers `@w.r.academy`. À remplacer par les adresses définitives
      (chercher `instagram.com` dans les fichiers).
- [x] ~~Saisons de chaque club~~ — complétées en v13 : OL de 6 à 15 ans,
      MHSC en U19 National, Grenoble 2017-2019, OM 2019-2020, Nancy
      2020-2021, Yverdon Sport 2022-2023, Thonon 2023-2024.
- [ ] **Autorisations parentales de droit à l'image** : des mineures sont
      identifiables sur la vidéo et les photos.
- [ ] **Lyon ou Paris ?** Le compte Instagram indique Lyon, l'adresse légale
      déclarée est à Paris (231 rue Saint-Honoré). Le site dit actuellement
      « Lyon » côté visible et « Paris » dans les mentions légales et le
      balisage. À trancher : chercher `À CONFIRMER` dans le code.
- [ ] **Conditions générales de vente.** La boutique vend des biens à
      distance : il faut des CGV et une mention du droit de rétractation de
      14 jours pour les consommateurs, même sans paiement en ligne. À faire
      rédiger avant d'annoncer la boutique publiquement.
- [ ] **Prix et tailles disponibles** pour les trois articles de la boutique
      (pack complet, sweat à capuche, k-way). Ils affichent « sur demande ».
      Renseigner la clé `prix` dans `ARTICLES` (build_pages.py) pour un
      affichage direct.
- [ ] **Photos du sweat à capuche et du k-way** : les deux cartes utilisent
      pour l'instant le visuel neutre « à venir ». Déposer les fichiers dans
      `img/boutique/` (une version pleine et une version `-mini`) et changer
      la clé `img` dans `ARTICLES`.
- [ ] **Carte professionnelle d'éducateur sportif** (article L212-1 du Code du
      sport) : à vérifier avec Stella avant d'afficher une activité payante.

### Améliore nettement le rendu

- [x] ~~Export vidéo sans filigrane~~ — fait en v4 avec `0819.mp4`, propre,
      étalonné et rebouclé. Pour retraiter une nouvelle source :
      `python3 traiter-video.py nouvelle-source.mp4 13`
- [x] ~~Photos supplémentaires~~ — galerie avec filtres Photos / Vidéos.
      Les doublons (g03, g06, g09) ont été retirés en v14 : il reste
      11 photos et 1 vidéo, toutes distinctes.
- [x] ~~Portrait de Stella~~ — remplacé en v13 par la photo fournie,
      recadrée en 4:5 pour l'accueil et en 3:4 pour la page L'académie.
- [ ] **Droit à l'image de la photo de Stella** : vérifier l'autorisation
      écrite de la personne photographiée — et de ses représentants légaux
      si elle est mineure — avant la mise en ligne publique.
- [ ] **Police Freshman** : déposer `freshman.woff2` dans `fonts/`, puis
      réactiver la déclaration mise en sommeil en haut de `css/style.css`
      (le commentaire indique quoi retirer). Sans ce fichier, le site utilise
      Graduate, très proche — et depuis la v13 il ne déclenche plus d'erreur
      404 sur chaque page.
- [ ] **Descriptions des partenaires** à faire valider, et liens vers leurs
      sites à renseigner (`partenaires.html`, chercher `Visiter le site`).
- [ ] **Logo vectoriel.** Le PNG a été détouré automatiquement depuis un JPEG
      à fond noir : les panneaux noirs du ballon sont devenus transparents.
      Invisible sur fond sombre, mais un SVG d'origine serait mieux.
- [ ] **Nom de domaine** au nom de Stella, et **fiche Google Business Profile**
      (plus rentable qu'un site seul pour une activité locale).
- [ ] Remplacer `https://www.westriseacademy.fr/` dans les balises
      `canonical`, `sitemap.xml` et `robots.txt` par le domaine réel.
- [ ] Compte TikTok : le lien pointe vers `@w.r.academy`, à vérifier.

## Choix graphiques

- Le doré du site (`--or: #C49C64`) est calé sur la teinte réelle du blason
  (35° de teinte, un bronze chaud) plutôt que sur un jaune. La couleur exacte
  du logo, `#95713F`, est disponible dans la variable `--or-profond` : elle
  est trop sombre pour du texte sur fond noir (contraste 3,9:1, sous le seuil
  d'accessibilité), d'où la version éclaircie pour les textes et les boutons.
- Les logos des partenaires ont été détourés et placés sur un canevas carré
  identique (520 × 520 px, fond transparent), pour qu'ils s'affichent tous à
  la même taille sans encadré blanc. Le logo Marine Prépa Mentale, conçu pour
  un fond clair, a été éclairci pour rester lisible sur fond sombre.

## Mettre le site à jour

Une fois le site créé sur Netlify, chaque mise à jour se fait depuis le
tableau de bord du site, onglet **Deploys** : la zone de dépôt en bas de page
accepte le dossier `site` par glisser-déposer. Le nouveau déploiement remplace
l'ancien en quelques secondes, l'adresse ne change pas.

Le fichier `_headers` est réglé sur un cache court pour les images, la vidéo,
le CSS et le JavaScript. C'est volontaire : les noms de fichiers ne changent
pas d'une version à l'autre, donc un cache long ferait voir l'ancienne version
aux visiteurs déjà venus. Seules les polices, dont le nom est figé, sont mises
en cache un an.

Chaque déploiement est conservé dans l'historique : en cas de problème, ouvrir
le déploiement précédent et cliquer sur **Publish deploy** remet le site dans
son état d'avant.

## Notes techniques

- Les polices sont **auto-hébergées** plutôt que chargées depuis Google Fonts :
  c'est plus rapide, et cela évite de transmettre l'adresse IP des visiteurs à
  Google, point sensible côté RGPD en France.
- Aucun cookie, aucune mesure d'audience : pas de bandeau de consentement à
  gérer. Si un suivi devient nécessaire, Netlify Analytics ou Plausible
  fonctionnent sans cookies.
- Pas de Google Maps intégré, pour la même raison.
- La vidéo pèse 12,4 Mo : c'est la séquence complète de 40 secondes, à la
  qualité demandée. Elle n'est pas chargée sur mobile ni en mode économie de
  données, et l'option `faststart` la diffuse en flux progressif — la lecture
  démarre après quelques centaines de kilo-octets, sans attendre le fichier
  entier. Si le chargement paraît trop lourd, descendre le débit de 2600 à
  1800 kb/s ramène le fichier à environ 8,5 Mo pour une différence quasi
  invisible derrière le voile sombre de la bannière.
