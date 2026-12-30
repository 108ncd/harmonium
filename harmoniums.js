/* ================== À MODIFIER ICI / EDIT HERE ==================
   Photos : déposez-les dans le dossier "images" avec le nom indiqué
   (harmonium-1.jpg, mridanga-1.jpg…). Elles remplacent les dessins.

   RATES : les tarifs, les mêmes pour tous les instruments.
           buy:true = achat, harmoniums seulement.
   price : seulement si un harmonium a un tarif différent,
           ex. { fr:"90 $ pour 3 mois", en:"$90 for 3 months" }
   note  : ex. { fr:"3 octaves, avec étui", en:"3 octaves, with case" }
   Laissez "" si vous n'avez rien à indiquer. Leave "" for nothing.
   available : false = affiché « Non disponible »
   Pour retirer un instrument, supprimez sa ligne.
   ================================================================ */
const CONTACT_EMAIL = "108.ncd@gmail.com";

const MIN_MONTHS = 3; // durée minimale de location, en mois
const DEPOSIT = 200;  // dépôt remboursable par location, en $ (0 = aucun)
const RATES = [
  { price:70,  fr:"Louer 3 mois", en:"Rent 3 months" },
  { price:120, fr:"Louer 6 mois", en:"Rent 6 months" },
  { price:700, fr:"Acheter",      en:"Buy", buy:true },
];

const HARMONIUMS = [
  { photo:"harmonium-1", name:"Harmonium 1", note:"", price:"", available:true, wood:"#8A2B22" },
  { photo:"harmonium-2", name:"Harmonium 2", note:"", price:"", available:true, wood:"#B8722C" },
  { photo:"harmonium-3", name:"Harmonium 3", note:"", price:"", available:true, wood:"#4A2A1E" },
  { photo:"harmonium-4", name:"Harmonium 4", note:"", price:"", available:true, wood:"#A5482A" },
  { photo:"harmonium-5", name:"Harmonium 5", note:"", price:"", available:true, wood:"#6B1F2E" },
];

const MRIDANGAS = [
  { photo:"mridanga-1", name:"Mridanga 1", note:"", price:"", available:true, wood:"#9A4A24" },
  { photo:"mridanga-2", name:"Mridanga 2", note:"", price:"", available:true, wood:"#6A2A1E" },
];
