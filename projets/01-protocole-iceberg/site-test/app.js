(function () {
  const cfg = window.ICEBERG_CONFIG || {};
  const rawNumber = String(cfg.whatsappNumber || "").trim();
  const cleanNumber = rawNumber.replace(/\D/g, "");
  const isConfigured =
    cleanNumber.length >= 8 && !rawNumber.toUpperCase().includes("X");

  // Source tracking (?src=fb, ?src=video, ?src=pub, ?src=pdf, ?src=wa)
  const params = new URLSearchParams(window.location.search);
  const urlSrc = (params.get("src") || "").trim().toLowerCase().replace(/[^a-z0-9_-]/g, "");
  let activeSrc = urlSrc;

  try {
    if (urlSrc) {
      window.sessionStorage.setItem("iceberg_src", urlSrc);
    } else {
      activeSrc = window.sessionStorage.getItem("iceberg_src") || "";
    }
  } catch (_) {
    // Ignore storage restrictions in private browsers
  }

  // Optional cookieless GoatCounter analytics
  const gcCode = String(cfg.goatcounterCode || "").trim();
  if (gcCode && !document.querySelector('script[data-goatcounter]')) {
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://gc.zgo.at/count.js";
    script.setAttribute("data-goatcounter", "https://" + gcCode + ".goatcounter.com/count");
    document.head.appendChild(script);
  }

  function trackEvent(eventName) {
    if (window.goatcounter && typeof window.goatcounter.count === "function") {
      try {
        window.goatcounter.count({
          path: "/" + eventName,
          event: true
        });
      } catch (_) {
        // Never break UX for analytics
      }
    }
  }

  function buildMessage(kind) {
    const refTag = activeSrc ? " [Ref: " + activeSrc.toUpperCase() + "]" : "";
    if (kind === "reserve") {
      return (
        "JE RÉSERVE — Je bloque ma place parmi les 30 premières commandes du Protocole de l'Iceberg au Tarif de Lancement (6 000 FCFA)." +
        refTag
      );
    }
    return (
      "Salut ! Je veux recevoir gratuitement Le Scanner de l'Iceberg (PDF 2 pages) + l'Audio Reset #0 (5 min)." +
      refTag
    );
  }

  function showPreviewNotice(message) {
    const box = document.getElementById("preview-notice");
    if (!box) return;
    box.hidden = false;
    box.innerHTML =
      "<strong>Mode aperçu :</strong> remplis ton vrai numéro dans <code>site-test/config.js</code> (ligne <code>whatsappNumber</code>) avant de publier. Voici le message exact qui sera pré-rempli sur WhatsApp :";
    const code = document.createElement("code");
    code.textContent = message;
    box.appendChild(code);
    box.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  // Wire all WhatsApp action buttons
  document.querySelectorAll("[data-wa]").forEach(function (el) {
    const kind = el.getAttribute("data-wa");
    const message = buildMessage(kind);
    const href = isConfigured
      ? "https://wa.me/" + cleanNumber + "?text=" + encodeURIComponent(message)
      : "#";

    el.setAttribute("href", href);
    if (isConfigured) {
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    }

    el.addEventListener("click", function (event) {
      trackEvent("clic-wa-" + kind + "-" + (activeSrc || "direct"));
      if (!isConfigured) {
        event.preventDefault();
        showPreviewNotice(message);
      }
    });
  });

  // Page B: Honest Fake Door reveal
  const btnCommander = document.getElementById("btn-commander");
  const offreSection = document.getElementById("offre-section");
  const faussePorte = document.getElementById("fausse-porte");
  const doorTitle = document.getElementById("door-title");
  const btnRetour = document.getElementById("btn-retour-offre");

  if (btnCommander && offreSection && faussePorte) {
    btnCommander.addEventListener("click", function () {
      trackEvent("clic-commander-" + (activeSrc || "direct"));
      offreSection.hidden = true;
      faussePorte.hidden = false;
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (doorTitle) {
        doorTitle.focus({ preventScroll: true });
      }
    });
  }

  if (btnRetour && offreSection && faussePorte) {
    btnRetour.addEventListener("click", function () {
      faussePorte.hidden = true;
      offreSection.hidden = false;
      const notice = document.getElementById("preview-notice");
      if (notice) notice.hidden = true;
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
