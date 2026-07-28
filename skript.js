/* Bustour Düsseldorf – Führungswissen
   Ein einziges Skript, keine Abhängigkeiten. */

(function () {
  'use strict';

  /* --- Menü öffnen und schließen --- */
  var schalter = document.querySelector('.menue-schalter');
  var menue = document.querySelector('.menue');

  if (schalter && menue) {
    schalter.addEventListener('click', function () {
      var offen = menue.classList.toggle('offen');
      schalter.setAttribute('aria-expanded', offen ? 'true' : 'false');
      schalter.textContent = offen ? 'Schließen' : 'Kapitel';
    });

    document.addEventListener('click', function (e) {
      if (window.innerWidth < 992 && menue.classList.contains('offen') &&
          !menue.contains(e.target) && e.target !== schalter) {
        menue.classList.remove('offen');
        schalter.setAttribute('aria-expanded', 'false');
        schalter.textContent = 'Kapitel';
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menue.classList.contains('offen')) {
        menue.classList.remove('offen');
        schalter.setAttribute('aria-expanded', 'false');
        schalter.textContent = 'Kapitel';
        schalter.focus();
      }
    });
  }

  /* --- Bilder: Platzhalter bleibt stehen, bis die Datei wirklich da ist --- */
  var bilder = document.querySelectorAll('.bild img');
  Array.prototype.forEach.call(bilder, function (img) {
    function zeigen() { img.closest('.bild').classList.add('geladen'); }
    if (img.complete && img.naturalWidth > 0) { zeigen(); }
    img.addEventListener('load', function () {
      if (img.naturalWidth > 0) { zeigen(); }
    });
  });

  /* --- Nach oben --- */
  var hoch = document.querySelector('.nachoben');
  if (hoch) {
    window.addEventListener('scroll', function () {
      hoch.classList.toggle('sichtbar', window.scrollY > 700);
    }, { passive: true });
    hoch.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();
