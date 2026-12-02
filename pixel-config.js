// Instellingen van de pixelate-ronde. De foto's komen uit pixel-fotos.js (gemaakt door maak-pixel.py).
window.PIXEL_CONFIG = {
  // De stappen waarin de foto scherper wordt. `breedte` is het aantal blokjes langs de langste zijde
  // (hoe lager, hoe grover), `punten` is wat het team krijgt als het in die stap goed raadt.
  // Na de laatste stap is de foto nog niet helemaal scherp; die ziet iedereen pas bij de onthulling.
  fasen: [
    { breedte: 5, punten: 10 },
    { breedte: 8, punten: 8 },
    { breedte: 13, punten: 6 },
    { breedte: 21, punten: 4 },
    { breedte: 36, punten: 2 },
    { breedte: 64, punten: 1 },
  ],

  // Hoe lang elke stap blijft staan voordat de foto vanzelf scherper wordt.
  faseSeconden: 12,

  // Punten eraf bij een fout antwoord (0 = alleen even uitgesloten voor die foto).
  foutAftrek: 0,
};
