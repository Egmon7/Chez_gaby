function dish(name, en) {
  return { name, en: en || "", price: "—" };
}

const categoryOrder = [
  "entrees",
  "entrees-froides",
  "entrees-chaudes",
  "poissons",
  "viandes",
  "volailles",
  "fruits-de-mer",
  "plats",
  "autres",
  "desserts",
];

const categoryMeta = {
  entrees: { title: "Entrées", nav: "Entrées" },
  "entrees-froides": { title: "Entrées froides", nav: "Froides", subtitle: "Cold starters" },
  "entrees-chaudes": { title: "Entrées chaudes", nav: "Chaudes", subtitle: "Hot starters" },
  poissons: { title: "Plats — Poissons", nav: "Poissons" },
  viandes: { title: "Plats — Viandes", nav: "Viandes", subtitle: "Meats" },
  volailles: { title: "Plats — Volailles", nav: "Volailles" },
  "fruits-de-mer": { title: "Fruits de mer", nav: "Fruits de mer" },
  plats: { title: "Plats", nav: "Plats", subtitle: "Dishes" },
  autres: { title: "Autres", nav: "Autres", subtitle: "Others" },
  desserts: { title: "Desserts", nav: "Desserts" },
};

const menuData = {
  entrees: {
    title: "Entrées",
    items: [
      dish("Cossa / Gambas croquant"),
      dish("Crème de cossa"),
      dish("Noix de Saint-Jacques au porc ibérique"),
      dish("Salade grecque à la feta"),
      dish("Caviar"),
      dish("Toasts aux champignons", "Toast with mushrooms"),
      dish("Coquille de poisson", "Scallop of fish"),
      dish("Aubergines farcies", "Stuffed aubergines"),
    ],
  },
  "entrees-froides": {
    title: "Entrées froides",
    items: [
      dish("Roulade de jambon", "Ham roulade"),
      dish("Tartare au saumon", "Tartare with salmon"),
      dish("Saumon fumé", "Smoked salmon"),
      dish("Foie gras de canard", "Duck foie gras"),
      dish("Tomate mozzarella", "Tomato mozzarella"),
      dish("Salade de pieuvre", "Octopus salad"),
      dish("Cocktail de cossas", "Cossa cocktail"),
      dish("Tomates aux cossas", "Tomatoes with cossas"),
      dish("Œufs à la russe", "Russian eggs"),
      dish("Salade niçoise", "Niçoise salad"),
      dish("Salade verte", "Green salad"),
      dish("Salade mixte", "Mixed salad"),
    ],
  },
  "entrees-chaudes": {
    title: "Entrées chaudes",
    items: [
      dish("1×6 Escargots de Bourgogne", "Burgundy snails"),
      dish("Chouriço grillé Portugal", "Grilled chorizo"),
      dish("Croquettes de morue ou crevette", "Cod or shrimp croquettes"),
      dish("Coquille de poisson", "Scallop of fish"),
      dish("Beignets de cossas", "Cossa fritters"),
      dish("Cossas spécial « Chez Gaby »", "Special cossas at Gaby's"),
      dish("Cuisses de grenouilles", "Frog legs"),
      dish("Croque madame / monsieur", "Croque madame / monsieur"),
    ],
  },
  poissons: {
    title: "Plats — Poissons",
    items: [
      dish("Capitaine", "Perch"),
      dish("Capitaine grillé", "Grilled perch"),
      dish("Brochette de capitaine", "Perch skewer"),
      dish("Filet de capitaine", "Perch fillet"),
      dish("Coquilles Saint-Jacques au beurre blanc"),
      dish("Filet de king klip", "King klip fillet"),
      dish("Riz aux fruits de mer", "Seafood rice"),
      dish("Riz de pieuvre", "Octopus rice"),
      dish("Morue grillée ou bouillie avec légumes", "Roasted or boiled cod with vegetables"),
      dish("Morue à la braz", "Cod with braz"),
      dish("Calderade de morue", "Cod calderade"),
      dish("Cossas Gaby plat", "Cossas Gaby platter"),
      dish("Cossas Zélia"),
      dish("Cossas moyenne plat", "Average cossas platter"),
      dish("Cossas royal", "Royal cossas"),
      dish("Langouste au beurre blanc ou nature", "Lobster with white butter or plain"),
      dish("Sole meunière", "Sole meunière"),
      dish("Le bar"),
      dish("Filet de sole pané", "Breaded sole fillet"),
      dish("Poissons au four", "Oven-baked fish"),
      dish("Calamars Sevillana", "Sevillana squid"),
      dish("Calamars grillés", "Grilled squid"),
      dish("Sauces"),
    ],
  },
  viandes: {
    title: "Plats — Viandes",
    items: [
      dish("Filet", "Fillet"),
      dish("Filet à la bière", "Fillet with beer"),
      dish("Filet américain", "American fillet"),
      dish("Filet Gaby", "Gaby fillet"),
      dish("Filet forestier", "Forest fillet"),
      dish("Brochettes viande", "Meat skewers"),
      dish("Entrecôte", "Rib steak"),
      dish("Bitoque spécial", "Special bitoque"),
      dish("Côtes de porc", "Pork cutlets"),
      dish("Cochon de lait", "Suckling pig"),
      dish("Escalope cordon bleu", "Cordon bleu escalope"),
      dish("Escalope gratinée aux champignons", "Mushroom gratinée escalope"),
      dish("Escalope milanaise", "Milanese escalope"),
      dish("Escalope de veau", "Veal escalope"),
      dish("Côtes de veau"),
      dish("Osso bucco"),
      dish("Côlette d'agneau Marco Polo", "Marco Polo lamb chop"),
      dish("Carré d'agneau", "Rack of lamb"),
      dish("Magret de canard", "Duck breast"),
      dish("Jambonneau de porc", "Pork knuckle"),
      dish("Sauces"),
    ],
  },
  volailles: {
    title: "Plats — Volailles",
    items: [dish("Magret de canard"), dish("Poussin braisé")],
  },
  "fruits-de-mer": {
    title: "Fruits de mer",
    items: [
      dish("Plateau de fruits de mer"),
      dish("Riz aux gambas Natkaz"),
      dish("Pieuvre à la Lorena à l'ail ou pili"),
      dish("Homard"),
      dish("Pince royale de crabe"),
      dish("Saint-Jacques façon Nathalie à l'ail ou pili"),
      dish("Spaghetti Léoncy à la truffe"),
      dish("Tagliatelle Pitchou à la crème de cossa"),
    ],
  },
  plats: {
    title: "Plats",
    items: [
      dish("Gambas tiger", "Tiger prawns"),
      dish("Cossa moyenne", "Average cossa"),
      dish("Cossa royal", "Royal cossa"),
      dish("Filet de king klip", "King klip fillet"),
      dish("Filet Rossini", "Rossini fillet"),
      dish("Filet crème d'épinard", "Spinach cream fillet"),
      dish("Filet sauce gorgonzola ou roquefort", "Gorgonzola or Roquefort sauce fillet"),
      dish("Tournedos mexicaine", "Mexican tournedos"),
      dish("Filet parmegiani", "Parmegiani fillet"),
      dish("Filet Gaby", "Gaby fillet"),
      dish("Filet aux échalotes", "Shallot fillet"),
    ],
  },
  autres: {
    title: "Autres",
    items: [
      dish("Pregos normal ou spécial", "Normal or special pregos"),
      dish("Pregos assiette", "Pregos plate"),
      dish("Pregos assiette champignon", "Mushroom pregos plate"),
      dish("Aubergines farcies", "Stuffed aubergines"),
      dish("Cailles grillées", "Grilled quail"),
      dish("½ Poulet grillé", "Half roasted chicken"),
      dish("Spaghetti bolognaise", "Spaghetti bolognese"),
      dish("Lasagne maison viande ou légumes", "House meat or vegetable lasagne"),
      dish("Feijoada cassoulet"),
      dish("Demi plat", "Half portion"),
    ],
  },
  desserts: {
    title: "Desserts",
    items: [
      dish("Mousse au chocolat", "Chocolate mousse"),
      dish("Crêpes au sucre", "Sugar crêpes"),
      dish("Crêpes comédie flambée", "Flambéed comedy crêpes"),
      dish("Coupe de glace", "Ice cream sundae"),
      dish("Dame blanche", "White lady"),
      dish("Gâteau maison", "House cake"),
      dish("Cappuccino"),
      dish("Irish coffee"),
      dish("Thé", "Tea"),
      dish("Bica (café expresso)", "Espresso"),
    ],
  },
};

function parsePrice(priceStr) {
  const match = String(priceStr).match(/(\d+(?:[.,]\d+)?)/);
  return match ? parseFloat(match[1].replace(",", ".")) : 0;
}

function getCartTotal(items) {
  return items.reduce((sum, item) => sum + parsePrice(item.price) * item.qty, 0);
}

function buildDeliveryMessage(items, customer = {}) {
  const lines = items.map((item) => `- ${item.qty}x ${item.name}`);
  const total = getCartTotal(items);
  const siteName = typeof SITE !== "undefined" ? SITE.name : "Chez Gaby";
  const message = [
    `Bonjour ${siteName}, je souhaite commander :`,
    "",
    `Nom : ${customer.name || ""}`,
    `Adresse : ${customer.address || ""}`,
    "",
    "Commande :",
    ...lines,
    "",
    total > 0 ? `Total estimé : ~${total} USD` : "Merci de me confirmer les prix.",
    "",
    "Merci !",
  ];

  return encodeURIComponent(message.join("\n"));
}

function getDeliveryUrl(items, customer = {}) {
  const phone = typeof SITE !== "undefined" ? SITE.deliveryPhone : "243819976959";
  return `https://wa.me/${phone}?text=${buildDeliveryMessage(items, customer)}`;
}
