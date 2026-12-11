(function () {
  "use strict";

  var STORAGE_KEY = "lexgestion-cookie-consent";
  var banner = document.querySelector("[data-cookie-banner]");
  if (!banner) return;

  var stored = null;
  try {
    stored = window.localStorage.getItem(STORAGE_KEY);
  } catch (error) {
    stored = null;
  }

  if (!stored) {
    banner.hidden = false;
  }

  function decide(value) {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch (error) {
      /* El navegador puede bloquear el almacenamiento; se oculta igualmente. */
    }
    banner.hidden = true;
  }

  var accept = banner.querySelector("[data-cookie-accept]");
  var reject = banner.querySelector("[data-cookie-reject]");

  if (accept) {
    accept.addEventListener("click", function () {
      decide("accepted");
    });
  }

  if (reject) {
    reject.addEventListener("click", function () {
      decide("rejected");
    });
  }
})();
