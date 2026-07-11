/* ==========================================================================
   MAISON SYLLA — catalogue produits
   Toutes les icônes sont dessinées en SVG (pas de photos protégées).
   Pour brancher de vraies photos plus tard : remplacer product.icon par
   une balise <img src="chemin-vers-photo.jpg">.
   ========================================================================== */

const ICONS = {
  fer: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 40c0-10 8-20 24-20 10 0 16 5 18 10l2 4-4 2H14z"/><circle cx="40" cy="26" r="2" fill="currentColor" stroke="none"/><path d="M20 40v6M34 40v6M8 46h34"/></svg>`,
  mixeur: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h20l-4 26H26z"/><path d="M20 38h24l3 8a4 4 0 0 1-4 6H21a4 4 0 0 1-4-6z"/><path d="M28 12V8h8v4M30 20l4 6M34 20l-4 6"/></svg>`,
  ventilateur: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="26" r="3" fill="currentColor" stroke="none"/><path d="M32 26c0-8 6-14 12-12 2 6-2 12-12 12zM32 26c-8 0-14-6-12-12 6-2 12 2 12 12zM32 26c4 7 2 15-6 18-4-5-2-13 6-18z"/><circle cx="32" cy="26" r="13"/><path d="M32 40v14M22 54h20"/></svg>`,
  lampe: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="16" y="10" width="12" height="18" rx="2"/><path d="M16 14h12M16 18h12M16 22h12"/><circle cx="40" cy="34" r="10"/><path d="M40 44v6M34 54h12M36 30l8 8M44 30l-8 8"/></svg>`,
  radio: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="10" y="22" width="44" height="26" rx="3"/><circle cx="22" cy="35" r="6"/><path d="M36 30h10M36 36h10M36 42h6"/><path d="M18 22l6-10h16l6 10"/></svg>`,
  multiprise: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="24" width="48" height="16" rx="8"/><circle cx="20" cy="32" r="2.4" fill="currentColor" stroke="none"/><circle cx="32" cy="32" r="2.4" fill="currentColor" stroke="none"/><circle cx="44" cy="32" r="2.4" fill="currentColor" stroke="none"/><path d="M4 32h4M56 32h4"/></svg>`,

  assiette: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2"><circle cx="32" cy="32" r="22"/><circle cx="32" cy="32" r="12"/></svg>`,
  verre: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10h24l-4 30a8 8 0 0 1-16 0z"/><path d="M26 48h12M32 48v6"/></svg>`,
  theiere: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 32c0-6 6-8 14-8h6c8 0 14 4 14 10s-8 10-17 10-17-6-17-12z"/><path d="M46 28c6-2 10 1 10 5s-4 6-9 6"/><path d="M20 24v-6c0-2 2-4 5-4M32 24v-8"/></svg>`,
  plat: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><ellipse cx="32" cy="32" rx="26" ry="12"/><ellipse cx="32" cy="32" rx="14" ry="6"/></svg>`,
  saladier: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 26h44c-2 12-10 20-22 20S12 38 10 26z"/><ellipse cx="32" cy="26" rx="22" ry="6"/></svg>`,
  couverts: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8v20M22 8v20M18 28c0 4 2 6 4 6v22"/><path d="M40 8c-4 0-6 4-6 10s2 10 6 10v26"/></svg>`,

  gourdeinox: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="22" y="8" width="10" height="8" rx="2"/><path d="M18 20c0-2 2-4 4-4h10c2 0 4 2 4 4v30a6 6 0 0 1-6 6h-6a6 6 0 0 1-6-6z"/><path d="M18 32h18"/></svg>`,
  thermos: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="24" y="8" width="16" height="10" rx="2"/><path d="M18 22c0-3 2-4 4-4h20c2 0 4 1 4 4v28a6 6 0 0 1-6 6H24a6 6 0 0 1-6-6z"/><path d="M18 30h28"/></svg>`,
  bouteilleverre: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M28 6h8v10l4 6v30a4 4 0 0 1-4 4h-8a4 4 0 0 1-4-4V22l4-6z"/><path d="M22 34h20"/></svg>`,
  mugisotherme: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="16" y="14" width="26" height="36" rx="4"/><path d="M42 24h6a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4h-6"/><path d="M22 8h14"/></svg>`,
  gourdesport: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M26 10h12l2 8-4 4v28a4 4 0 0 1-4 4a4 4 0 0 1-4-4V22l-4-4z"/><path d="M22 34h20"/></svg>`,
  lotgourdes: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 14h8v6l3 3v22a3 3 0 0 1-3 3h-8a3 3 0 0 1-3-3V23l3-3z"/><path d="M34 10h10v7l3 3v26a3 3 0 0 1-3 3H34a3 3 0 0 1-3-3V20l3-3z"/></svg>`,
};

const CATEGORIES = {
  electronique: { label: 'Électronique', slug: 'electronique', desc: "Petit électroménager fiable pour la maison : fers, mixeurs, ventilateurs et plus.", icon: ICONS.ventilateur },
  vaisselle:    { label: 'Vaisselle',    slug: 'vaisselle',    desc: "Services de table, verres et plats pour recevoir avec élégance.", icon: ICONS.assiette },
  gourdes:      { label: 'Gourdes & Drinkware', slug: 'gourdes', desc: "Gourdes isothermes et bouteilles pour la maison, le bureau ou la route.", icon: ICONS.gourdeinox },
};

const PRODUCTS = [
  // ---- Électronique ----
  { id: 'elec-01', cat: 'electronique', name: 'Fer à repasser vapeur Pro', price: 15000, stock: true, icon: ICONS.fer,
    desc: "Fer à repasser vapeur avec semelle anti-adhésive et réservoir d'eau amovible. Idéal pour un repassage rapide et net, y compris sur les tissus délicats." },
  { id: 'elec-02', cat: 'electronique', name: 'Mixeur blender 3 vitesses', price: 22000, stock: true, icon: ICONS.mixeur,
    desc: "Blender robuste 1,5L, lames en inox, 3 vitesses. Parfait pour jus, sauces et attiéké maison." },
  { id: 'elec-03', cat: 'electronique', name: 'Ventilateur sur pied 16"', price: 28000, stock: true, icon: ICONS.ventilateur,
    desc: "Ventilateur oscillant sur pied, hauteur réglable, 3 vitesses. Une valeur sûre pour la saison chaude." },
  { id: 'elec-04', cat: 'electronique', name: 'Lampe solaire rechargeable', price: 9000, stock: true, icon: ICONS.lampe,
    desc: "Lampe LED avec panneau solaire intégré et batterie rechargeable. Autonomie longue durée, idéale en cas de coupure." },
  { id: 'elec-05', cat: 'electronique', name: 'Radio portable AM/FM', price: 12500, stock: false, icon: ICONS.radio,
    desc: "Radio compacte avec grand haut-parleur, fonctionne sur secteur ou piles. Réception claire en toute circonstance." },
  { id: 'elec-06', cat: 'electronique', name: 'Multiprise parafoudre 4 ports', price: 7500, stock: true, icon: ICONS.multiprise,
    desc: "Multiprise avec protection contre les surtensions, câble 2 mètres. Sécurise vos appareils électroniques." },

  // ---- Vaisselle ----
  { id: 'vai-01', cat: 'vaisselle', name: "Service de table 12 pièces", price: 32000, stock: true, icon: ICONS.assiette,
    desc: "Service complet en porcelaine blanche : assiettes plates, creuses et à dessert. Élégance sobre pour toutes les tables." },
  { id: 'vai-02', cat: 'vaisselle', name: 'Lot de 6 verres à eau', price: 9500, stock: true, icon: ICONS.verre,
    desc: "Verres en verre trempé résistant, design classique. Vendus par lot de six." },
  { id: 'vai-03', cat: 'vaisselle', name: 'Théière en porcelaine 1L', price: 11000, stock: true, icon: ICONS.theiere,
    desc: "Théière élégante à motifs discrets, capacité 1 litre, avec filtre intégré." },
  { id: 'vai-04', cat: 'vaisselle', name: 'Plat de service ovale', price: 8500, stock: true, icon: ICONS.plat,
    desc: "Grand plat ovale en céramique, parfait pour riz, poisson ou viande en sauce." },
  { id: 'vai-05', cat: 'vaisselle', name: 'Saladier décoré', price: 6500, stock: false, icon: ICONS.saladier,
    desc: "Saladier profond en céramique avec motif peint à la main." },
  { id: 'vai-06', cat: 'vaisselle', name: 'Set de couverts inox 24 pièces', price: 18000, stock: true, icon: ICONS.couverts,
    desc: "Couverts en acier inoxydable poli, résistants et faciles à entretenir. Set complet pour 6 personnes." },

  // ---- Gourdes / Drinkware ----
  { id: 'gou-01', cat: 'gourdes', name: 'Gourde inox isotherme 750ml', price: 8000, stock: true, icon: ICONS.gourdeinox,
    desc: "Garde vos boissons froides 24h ou chaudes 12h. Double paroi en acier inoxydable, sans BPA." },
  { id: 'gou-02', cat: 'gourdes', name: 'Thermos café 500ml', price: 9500, stock: true, icon: ICONS.thermos,
    desc: "Thermos compact pour le café ou le thé, bouchon étanche, idéal pour la route ou le bureau." },
  { id: 'gou-03', cat: 'gourdes', name: 'Bouteille en verre 1L', price: 5500, stock: true, icon: ICONS.bouteilleverre,
    desc: "Bouteille en verre borosilicate avec housse de protection. Pour une hydratation sans plastique." },
  { id: 'gou-04', cat: 'gourdes', name: 'Mug isotherme de voyage 350ml', price: 6000, stock: true, icon: ICONS.mugisotherme,
    desc: "Mug étanche avec anse, compatible porte-gobelet. Reste chaud pendant des heures." },
  { id: 'gou-05', cat: 'gourdes', name: 'Gourde de sport 1L', price: 4500, stock: true, icon: ICONS.gourdesport,
    desc: "Gourde légère avec bouchon push-pull, graduations de contenance. Parfaite pour le sport." },
  { id: 'gou-06', cat: 'gourdes', name: 'Lot de 2 gourdes enfant', price: 6500, stock: false, icon: ICONS.lotgourdes,
    desc: "Deux petites gourdes colorées, format école, faciles à ouvrir pour les enfants." },
];

function formatFCFA(n){
  return n.toLocaleString('fr-FR').replace(/\u202f|,/g,' ') + ' FCFA';
}

function getProduct(id){
  return PRODUCTS.find(p => p.id === id);
}
