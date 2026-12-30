// Gedeelde code voor het grote scherm en de telefoons.
(function () {
  const TEAMKLEUREN = ["#ff6b6b", "#4ade80", "#60a5fa", "#c084fc", "#22d3ee", "#f472b6", "#f2e15a", "#ffa927", "#e9edf2", "#c98b4b"];
  const MAX_PUNTEN = 5000;

  // Afstand in km tussen twee punten op aarde.
  function afstandKm(a, b) {
    const r = 6371;
    const rad = (x) => (x * Math.PI) / 180;
    const dLat = rad(b.lat - a.lat);
    const dLng = rad(b.lng - a.lng);
    const h =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
    return 2 * r * Math.asin(Math.min(1, Math.sqrt(h)));
  }

  // Punten: 5000 als je er bovenop zit, de helft bij ongeveer 1000 km.
  function punten(km) {
    if (km < 0.15) return MAX_PUNTEN;
    return Math.round(MAX_PUNTEN * Math.exp(-km / 1500));
  }

  function lengteNormaal(lng) {
    return ((((lng + 180) % 360) + 360) % 360) - 180;
  }

  function km(x) {
    if (x == null) return "geen gok";
    if (x < 1) return Math.round(x * 1000) + " m";
    if (x < 10) return x.toFixed(1).replace(".", ",") + " km";
    return Math.round(x).toLocaleString("nl-NL") + " km";
  }

  function getal(x) {
    return Math.round(x).toLocaleString("nl-NL");
  }

  // Verbinding: Supabase Realtime als die is ingesteld, anders BroadcastChannel
  // (alleen tabbladen in dezelfde browser, handig om te testen).
  function verbind(kamer, opBericht) {
    const cfg = window.SPEL_CONFIG || {};
    const kanaalNaam = "geospel-" + kamer;
    if (cfg.supabaseUrl && cfg.supabaseAnonKey && window.supabase) {
      const client = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey);
      const kanaal = client.channel(kanaalNaam, { config: { broadcast: { self: false } } });
      let klaar = false;
      const wachtrij = [];
      const v = { modus: "live", verbonden: false, opStatus: null };
      kanaal.on("broadcast", { event: "m" }, ({ payload }) => opBericht(payload));
      kanaal.subscribe((status) => {
        klaar = status === "SUBSCRIBED";
        v.verbonden = klaar;
        if (v.opStatus) v.opStatus(klaar);
        if (klaar) while (wachtrij.length) kanaal.send({ type: "broadcast", event: "m", payload: wachtrij.shift() });
      });
      v.stuur = (m) => {
        if (klaar) kanaal.send({ type: "broadcast", event: "m", payload: m });
        else wachtrij.push(m);
      };
      return v;
    }
    const bc = new BroadcastChannel(kanaalNaam);
    bc.onmessage = (e) => opBericht(e.data);
    return { modus: "test", verbonden: true, stuur: (m) => bc.postMessage(m) };
  }

  function willekeurigeCode() {
    const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ";
    let s = "";
    for (let i = 0; i < 4; i++) s += letters[Math.floor(Math.random() * letters.length)];
    return s;
  }

  function id() {
    return Math.random().toString(36).slice(2, 10);
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  // Proefronde telt niet mee en krijgt geen nummer; de echte rondes tellen vanaf 1.
  function echteRondes(plekken) { return plekken.filter((p) => !p.proef).length; }
  function rondeLabel(plekken, i) {
    if (plekken[i] && plekken[i].proef) return "Proefronde";
    const nr = plekken.slice(0, i + 1).filter((p) => !p.proef).length;
    return "Ronde " + nr + " van " + echteRondes(plekken);
  }

  window.Spel = { TEAMKLEUREN, MAX_PUNTEN, afstandKm, punten, lengteNormaal, km, getal, verbind, willekeurigeCode, id, esc, echteRondes, rondeLabel };
})();
