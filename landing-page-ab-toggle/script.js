(function () {
  "use strict";
  var stage = document.getElementById("stage");
  var modeNote = document.getElementById("modeNote");
  var segButtons = Array.prototype.slice.call(document.querySelectorAll(".seg"));
  var notes = {
    a: "Showing Variant A only — the friendly, feeling-first version.",
    both: "Showing both variants. On a narrow screen they stack.",
    b: "Showing Variant B only — the specific, price-first version."
  };

  function setMode(mode) {
    stage.setAttribute("data-mode", mode);
    segButtons.forEach(function (btn) {
      var on = btn.getAttribute("data-mode") === mode;
      btn.classList.toggle("is-on", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    modeNote.textContent = notes[mode];
  }
  segButtons.forEach(function (btn) {
    btn.addEventListener("click", function () { setMode(btn.getAttribute("data-mode")); });
  });

  /* Simulated interest meter: counts ONLY clicks made in this demo session.
     It is not traffic data and proves nothing about either variant. */
  var clicks = { a: 0, b: 0 };
  function renderMeter() {
    var total = clicks.a + clicks.b;
    ["a", "b"].forEach(function (key) {
      var pct = total === 0 ? null : Math.round((clicks[key] / total) * 100);
      document.getElementById("count" + key.toUpperCase()).textContent = clicks[key];
      document.getElementById("pct" + key.toUpperCase()).textContent =
        pct === null ? "—" : pct + "%";
      document.getElementById("bar" + key.toUpperCase()).style.width =
        (pct === null ? 0 : pct) + "%";
      document.getElementById("barWrap" + key.toUpperCase()).setAttribute(
        "aria-label",
        "Simulated interest bar for variant " + key.toUpperCase() + ": " +
          (pct === null ? "no simulated clicks yet" : pct + " percent of " + total + " simulated clicks")
      );
    });
  }
  document.querySelectorAll("[data-vote]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      clicks[btn.getAttribute("data-vote")] += 1;
      renderMeter();
      var original = btn.textContent;
      btn.textContent = "✓ Simulated click counted";
      btn.disabled = true;
      setTimeout(function () { btn.textContent = original; btn.disabled = false; }, 900);
    });
  });
  document.getElementById("resetMeter").addEventListener("click", function () {
    clicks.a = 0; clicks.b = 0; renderMeter();
  });
  renderMeter();

  /* Annotations spotlight the matching part in both variants */
  var annoButtons = Array.prototype.slice.call(document.querySelectorAll(".anno"));
  var annoStatus = document.getElementById("annoStatus");
  var defaultStatus = annoStatus.textContent;
  var spotNotes = {
    headline: "Spotlighting the headlines: feeling (A) versus fact + example price (B).",
    proof: "Spotlighting proof placement: buried at the bottom (A) versus up top (B). Both are placeholders — real reviews would replace them.",
    cta: "Spotlighting the calls to action: vague commitment (A) versus named next step + time cue (B).",
    offer: "Spotlighting the offer framing: effort described (A) versus friction removed (B)."
  };
  function clearSpotlight() {
    document.querySelectorAll(".spotlit").forEach(function (el) { el.classList.remove("spotlit"); });
    annoButtons.forEach(function (b) {
      b.classList.remove("is-on"); b.setAttribute("aria-pressed", "false");
    });
  }
  annoButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var part = btn.getAttribute("data-spot");
      var wasOn = btn.classList.contains("is-on");
      clearSpotlight();
      if (wasOn) { annoStatus.textContent = defaultStatus; return; }
      btn.classList.add("is-on");
      btn.setAttribute("aria-pressed", "true");
      document.querySelectorAll('[data-part="' + part + '"]').forEach(function (el) {
        el.classList.add("spotlit");
      });
      annoStatus.textContent = spotNotes[part] + " Tap again to clear.";
      /* If a single variant is showing, bring the spotlight into view gently */
      var first = document.querySelector(".spotlit");
      if (first && stage.getAttribute("data-mode") !== "both") {
        first.scrollIntoView({ block: "center", behavior: "smooth" });
      }
    });
  });
})();
