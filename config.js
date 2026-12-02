// Instellingen van het spel. De plekken staan in plekken-bron.js (zie de uitleg daar).
window.SPEL_CONFIG = {
  // Google Maps-sleutel voor Street View op het grote scherm.
  // Leeg = testmodus zonder Street View.
  // Afgeschermd in Google Cloud (project kerstquiz-geospel): alleen Maps JavaScript API,
  // alleen vanaf de toegestane webadressen. Voeg het hostingadres daar toe als het spel online staat.
  googleMapsKey: "AIzaSyAkDYJZQFxrLxjxp1aE-91VMYTsElma6bg",

  // Live koppeling tussen groot scherm en telefoons (Supabase Realtime).
  // Leeg = testmodus: werkt alleen met tabbladen in dezelfde browser.
  // Eigen Supabase-project "kerstquiz-geospel" (gratis, zonder tabellen). Deze sleutel is
  // bedoeld om openbaar in een webpagina te staan; er wordt alleen een live kanaal mee gebruikt.
  supabaseUrl: "https://zfrikgtfxmgetvaljgef.supabase.co",
  supabaseAnonKey: "sb_publishable_1tHdzMxvUcHJHkB1vcyieQ_lzXu4Oz7",

  // Hoe lang de teams per ronde mogen raden.
  rondeSeconden: 60,
};
