# Maison Sylla — site vitrine & panier

Site statique HTML/CSS/JS (sans framework), prêt à héberger sur **Netlify** ou **Vercel**.

## Structure
```
index.html          Page d'accueil
electronique.html    Catégorie Électronique
vaisselle.html        Catégorie Vaisselle
gourdes.html           Catégorie Gourdes & Drinkware
produit.html            Fiche produit (utilise ?id=elec-01 par ex.)
panier.html              Panier + formulaire de commande
contact.html             Coordonnées, réseaux, WhatsApp
css/style.css            Feuille de style (design system complet)
js/products.js           Catalogue produits (à remplacer par vos vrais produits)
js/cart.js                Panier (localStorage), en-tête/pied de page, WhatsApp
```

## Personnaliser rapidement

1. **Numéro WhatsApp** — dans `js/cart.js`, ligne 8 :
   ```js
   const WHATSAPP_NUMBER = '2250700000000';
   ```
   Remplacez par le vrai numéro (indicatif pays sans le +, sans espaces).

2. **Produits** — modifiez le tableau `PRODUCTS` dans `js/products.js`.
   Chaque produit a : `id`, `cat` (electronique / vaisselle / gourdes), `name`, `price` (en FCFA), `stock` (true/false), `icon` (SVG), `desc`.
   Pour utiliser de vraies photos plutôt que les icônes dessinées, remplacez
   `product.icon` par une balise `<img src="img/mon-produit.jpg" alt="...">`
   dans `PRODUCTS` (le CSS `.product-media img` s'affichera comme les SVG).

3. **Coordonnées** — adresse, horaires et réseaux sociaux dans `contact.html`.

4. **Couleurs / typographie** — tout est piloté par les variables CSS en haut
   de `css/style.css` (section `:root`).

## Paiement en ligne (étape suivante)

Le site est prêt à intégrer un agrégateur comme **CinetPay** (Orange Money,
MTN Money, Moov Money, carte bancaire) ou **Wave** :

1. Créez un compte marchand chez [CinetPay](https://cinetpay.com) ou [Wave Business](https://wave.com).
2. Sur la page `panier.html`, remplacez la soumission du formulaire
   (actuellement un lien WhatsApp) par un appel à leur API de paiement,
   en suivant leur documentation d'intégration JavaScript/HTML.
3. En attendant cette intégration, le site utilise WhatsApp comme méthode de
   commande — ce qui est courant et efficace en Côte d'Ivoire.

## Panier et données

Le panier utilise `localStorage` du navigateur : il persiste entre les pages
et les visites sur un même appareil, une fois le site déployé en ligne (ou
ouvert directement dans un navigateur). Il ne fonctionne pas dans certains
aperçus intégrés en environnement de chat — testez toujours sur le lien de
déploiement Netlify/Vercel final.

## Déploiement gratuit

**Netlify (glisser-déposer) :**
1. Allez sur [app.netlify.com/drop](https://app.netlify.com/drop)
2. Glissez le dossier `maison-sylla` complet
3. Votre site est en ligne en quelques secondes

**Vercel :**
1. Créez un compte sur [vercel.com](https://vercel.com)
2. `Add New Project` → importez le dossier (ou un dépôt GitHub contenant ces fichiers)
3. Aucune configuration de build nécessaire (site statique)

## Prochaines évolutions suggérées

- Remplacer les icônes SVG par de vraies photos produits
- Ajouter un vrai backend (Node/Express + base de données) pour gérer les
  stocks et les commandes automatiquement plutôt que via WhatsApp
- Intégrer CinetPay ou Wave pour un paiement en ligne complet
- Ajouter une page « Suivi de commande »
