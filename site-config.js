const SITE = {
  name: "Chez Gaby",
  tagline: "Cuisine lusitanienne — Kinshasa / Gombe",
  reservationPhone: "243819976959",
  deliveryPhone: "243819976959",
  instagram: "https://www.instagram.com/restochezgabykinshasa/",
  facebook: "https://www.facebook.com/1510535262509885",
  email: "restogabygabriel@gmail.com",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Chez+Gaby+Avenue+Roi+Baudouin+26+Kinshasa+Gombe",
  address: "Avenue Roi Baudouin, 26 — Kinshasa / Gombe",
  hours: {
    label: "Lundi – Dimanche",
    lunch: "Déjeuner : 12h – 15h",
    dinner: "Dîner : 18h – 23h",
    note: "Cave à vins et cigares sur place",
  },
};

function buildReservationMessage(data) {
  const lines = [
    "Bonjour Chez Gaby, je souhaite réserver une table :",
    "",
    `Nom : ${data.name}`,
    `Date : ${data.date}`,
    `Heure : ${data.time}`,
    `Personnes : ${data.guests}`,
  ];

  if (data.notes) {
    lines.push(`Demandes spéciales : ${data.notes}`);
  }

  lines.push("", "Merci !");
  return encodeURIComponent(lines.join("\n"));
}

function getReservationUrl(data) {
  return `https://wa.me/${SITE.reservationPhone}?text=${buildReservationMessage(data)}`;
}
