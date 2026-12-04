(function () {
  var T = {
    it: {
      nav_about: "Chi siamo", nav_values: "Principi", nav_contact: "Contatti",
      tagline: "Due soci, quote uguali.<br>Una sola visione di lungo periodo.",
      about_eyebrow: "Chi siamo", about_title: "Una holding costruita sulla parità.",
      about_p1: "Aequa Holding è una società con sede a Dubai, nata dall’incontro di due soci con quote uguali. “Aequa” è il latino per “pari”: il nome dice come la società è fatta e come intende decidere.",
      about_p2: "Il nostro simbolo è un arco diviso a metà, in due colori. Richiama il portico arabo (riwaq) e il portico italiano: due tradizioni, una sola struttura.",
      values_eyebrow: "Principi",
      v1_t: "Parità", v1_p: "Ogni decisione importante nasce da due voci con lo stesso peso.",
      v2_t: "Chiarezza", v2_p: "Strutture semplici, regole scritte, rapporti trasparenti con i partner.",
      v3_t: "Continuità", v3_p: "Scelte pensate per durare, senza rincorrere la moda del momento.",
      contact_eyebrow: "Contatti", contact_title: "Parliamone.",
      c_addr: "Indirizzo", c_mail: "Email", c_tel: "Telefono"
    },
    en: {
      nav_about: "About", nav_values: "Principles", nav_contact: "Contact",
      tagline: "Two partners, equal shares.<br>One long-term vision.",
      about_eyebrow: "About", about_title: "A holding company built on parity.",
      about_p1: "Aequa Holding is a Dubai-based company formed by two partners with equal shares. “Aequa” is Latin for “equal”: the name says how the company is built and how it means to decide.",
      about_p2: "Our symbol is a single arch split in two colours. It recalls the Arabic portico (riwaq) and the Italian one: two traditions, one structure.",
      values_eyebrow: "Principles",
      v1_t: "Parity", v1_p: "Every important decision comes from two voices of equal weight.",
      v2_t: "Clarity", v2_p: "Simple structures, written rules, transparent dealings with partners.",
      v3_t: "Continuity", v3_p: "Choices made to last, not to follow the fashion of the moment.",
      contact_eyebrow: "Contact", contact_title: "Let’s talk.",
      c_addr: "Address", c_mail: "Email", c_tel: "Phone"
    }
  };
  var btn = document.getElementById("lang");
  function set(l) {
    document.documentElement.lang = l;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = T[l][el.getAttribute("data-i18n")];
      if (v != null) el.innerHTML = v;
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
