(function () {
  var T = {
    it: {
      skip: "Vai al contenuto",
      nav_about: "Chi siamo", nav_work: "Attività", nav_approach: "Approccio", nav_contact: "Contatti",
      hero_eyebrow: "Holding immobiliare · Dubai",
      hero_title: "Costruiamo valore immobiliare con la stessa misura da entrambi i lati.",
      hero_lead: "Aequa Holding investe, sviluppa e gestisce immobili negli Emirati Arabi Uniti. Due soci, quote uguali, una sola visione di lungo periodo.",
      hero_cta: "Contattaci", hero_cta2: "Le nostre attività",
      about_eyebrow: "Chi siamo", about_title: "Una holding costruita sulla parità.",
      about_p1: "Aequa Holding è una società con sede a Dubai, nata dall’incontro di due soci con quote uguali. “Aequa” è il latino per “pari”: il nome dice come la società è fatta e come intende decidere.",
      about_p2: "Il nostro simbolo è un arco diviso a metà, in due colori. Richiama il portico arabo (riwaq) e il portico italiano: due tradizioni, una sola struttura.",
      work_eyebrow: "Attività", work_title: "Tre modi di lavorare sull’immobile.",
      w1_t: "Investimenti", w1_p: "Acquisizione di immobili residenziali e commerciali selezionati con criteri di posizione, qualità e redditività nel tempo.",
      w2_t: "Sviluppo", w2_p: "Iniziative di sviluppo seguite dall’idea al completamento, insieme a partner locali qualificati.",
      w3_t: "Gestione degli asset", w3_p: "Gestione e valorizzazione del patrimonio, con rendicontazione chiara per i soci e per i partner.",
      band: "Dubai e gli Emirati: un mercato aperto agli investitori internazionali.",
      values_eyebrow: "Approccio", values_title: "Poche regole, rispettate.",
      v1_t: "Parità", v1_p: "Ogni decisione importante nasce da due voci con lo stesso peso.",
      v2_t: "Chiarezza", v2_p: "Strutture semplici, regole scritte, rapporti trasparenti con i partner.",
      v3_t: "Continuità", v3_p: "Scelte pensate per durare, senza rincorrere la moda del momento.",
      contact_eyebrow: "Contatti", contact_title: "Parliamone.",
      contact_p: "Scrivici per proposte di investimento, partnership e collaborazioni.",
      c_addr: "Indirizzo", c_mail: "Email", c_tel: "Telefono", credits: "Foto",
      alt_skyline: "Skyline di Dubai al tramonto",
      alt_interior: "Interno residenziale luminoso con toni beige e bianco",
      alt_marina: "Yacht davanti ai grattacieli di Dubai Marina al tramonto"
    },
    en: {
      skip: "Skip to content",
      nav_about: "About", nav_work: "Activities", nav_approach: "Approach", nav_contact: "Contact",
      hero_eyebrow: "Real estate holding · Dubai",
      hero_title: "We build real estate value with the same measure on both sides.",
      hero_lead: "Aequa Holding invests in, develops and manages property in the United Arab Emirates. Two partners, equal shares, one long-term vision.",
      hero_cta: "Contact us", hero_cta2: "Our activities",
      about_eyebrow: "About", about_title: "A holding company built on parity.",
      about_p1: "Aequa Holding is a Dubai-based company formed by two partners with equal shares. “Aequa” is Latin for “equal”: the name says how the company is built and how it means to decide.",
      about_p2: "Our symbol is a single arch split in two colours. It recalls the Arabic portico (riwaq) and the Italian one: two traditions, one structure.",
      work_eyebrow: "Activities", work_title: "Three ways of working with property.",
      w1_t: "Investment", w1_p: "Acquisition of residential and commercial property chosen for location, quality and long-term yield.",
      w2_t: "Development", w2_p: "Development projects followed from concept to completion, together with qualified local partners.",
      w3_t: "Asset management", w3_p: "Management and enhancement of the portfolio, with clear reporting to partners and shareholders.",
      band: "Dubai and the UAE: a market open to international investors.",
      values_eyebrow: "Approach", values_title: "Few rules, kept.",
      v1_t: "Parity", v1_p: "Every important decision comes from two voices of equal weight.",
      v2_t: "Clarity", v2_p: "Simple structures, written rules, transparent dealings with partners.",
      v3_t: "Continuity", v3_p: "Choices made to last, not to follow the fashion of the moment.",
      contact_eyebrow: "Contact", contact_title: "Let’s talk.",
      contact_p: "Write to us about investment proposals, partnerships and collaborations.",
      c_addr: "Address", c_mail: "Email", c_tel: "Phone", credits: "Photos",
      alt_skyline: "Dubai skyline at sunset",
      alt_interior: "Bright residential interior in beige and white tones",
      alt_marina: "Yacht in front of the Dubai Marina skyscrapers at sunset"
    }
  };
  var btn = document.getElementById("lang");
  function set(l) {
    document.documentElement.lang = l;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = T[l][el.getAttribute("data-i18n")];
      if (v != null) el.innerHTML = v;
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var v = T[l][el.getAttribute("data-i18n-alt")];
      if (v != null) el.setAttribute("alt", v);
    });
    btn.textContent = l === "it" ? "EN" : "IT";
    try { localStorage.setItem("lang", l); } catch (e) {}
  }
  var start = "it";
  try { start = localStorage.getItem("lang") || start; } catch (e) {}
  if (start !== "it") set(start);
  btn.addEventListener("click", function () { set(document.documentElement.lang === "it" ? "en" : "it"); });
  document.getElementById("y").textContent = new Date().getFullYear();
})();
