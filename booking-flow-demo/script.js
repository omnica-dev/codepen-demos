(function () {
  "use strict";
  var state = { service: null, mins: null, price: null, dayIndex: null, date: null, time: null };
  var currentStep = 1;
  var SLOT_TIMES = ["9:00 AM", "10:30 AM", "12:00 PM", "1:30 PM", "3:00 PM", "4:30 PM", "6:00 PM", "7:30 PM"];

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------- Step navigation ---------- */
  function goTo(step) {
    currentStep = step;
    [1, 2, 3, 4].forEach(function (n) {
      $("panel" + n).hidden = n !== step;
      $("panel" + n).classList.toggle("is-active", n === step);
    });
    document.querySelectorAll("[data-step-dot]").forEach(function (li) {
      var n = Number(li.getAttribute("data-step-dot"));
      li.classList.toggle("is-current", n === step);
      li.classList.toggle("is-done", n < step);
      if (n === step) { li.setAttribute("aria-current", "step"); }
      else { li.removeAttribute("aria-current"); }
      li.querySelector(".dot").textContent = n < step ? "✓" : String(n);
    });
    $("progressFill").style.width = (step / 4 * 100) + "%";
    $("progressBar").setAttribute("aria-valuenow", String(step));
    var heading = $("h" + step + "step");
    if (heading) { heading.focus({ preventScroll: false }); }
    if (step === 3) { renderSummaryMini(); }
  }
  document.querySelectorAll("[data-back]").forEach(function (btn) {
    btn.addEventListener("click", function () { goTo(Number(btn.getAttribute("data-back"))); });
  });
  document.querySelectorAll("[data-edit]").forEach(function (btn) {
    btn.addEventListener("click", function () { goTo(Number(btn.getAttribute("data-edit"))); });
  });

  /* ---------- Step 1: service ---------- */
  var serviceBtns = Array.prototype.slice.call(document.querySelectorAll(".service"));
  serviceBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      serviceBtns.forEach(function (b) { b.setAttribute("aria-checked", "false"); });
      btn.setAttribute("aria-checked", "true");
      state.service = btn.getAttribute("data-service");
      state.mins = Number(btn.getAttribute("data-mins"));
      state.price = Number(btn.getAttribute("data-price"));
      $("err1").textContent = "";
    });
  });
  $("toStep2").addEventListener("click", function () {
    if (!state.service) {
      $("err1").textContent = "Please choose a service first — tap one of the cards above.";
      serviceBtns[0].focus();
      return;
    }
    goTo(2);
  });

  /* ---------- Step 2: next 7 days + deterministic availability ---------- */
  var daysEl = $("days"), slotsEl = $("slots");
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var dates = [];
  for (var i = 0; i < 7; i++) {
    var d = new Date(today); d.setDate(today.getDate() + i); dates.push(d);
  }
  function fmtDay(d) {
    return d.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });
  }
  /* Deterministic pseudo-availability: same day+slot is always taken/free
     within a given date, so the demo behaves like a real calendar would.
     In a live version this comes from the business's actual schedule. */
  function isTaken(date, slotIndex) {
    var seed = date.getFullYear() * 372 + (date.getMonth() + 1) * 31 + date.getDate();
    return ((seed * 7 + slotIndex * 13) % 5) < 2; /* ~40% taken */
  }
  function renderDays() {
    daysEl.innerHTML = dates.map(function (d, idx) {
      var dow = idx === 0 ? "Today" : d.toLocaleDateString(undefined, { weekday: "short" });
      var mon = d.toLocaleDateString(undefined, { month: "short" });
      return '<button type="button" class="day" data-day="' + idx + '" aria-pressed="' +
        (state.dayIndex === idx) + '" aria-label="' + esc(fmtDay(d)) + '">' +
        '<span class="dow">' + esc(dow) + '</span>' +
        '<span class="dnum">' + d.getDate() + '</span>' +
        '<span class="dmon">' + esc(mon) + "</span></button>";
    }).join("");
    daysEl.querySelectorAll(".day").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectDay(Number(btn.getAttribute("data-day")));
      });
    });
  }
  function renderSlots() {
    if (state.dayIndex === null) {
      $("slotsTitle").textContent = "Times — pick a day first";
      slotsEl.innerHTML = '<p class="hint">Choose a day above and the available times will appear here.</p>';
      return;
    }
    var date = dates[state.dayIndex];
    $("slotsTitle").textContent = "Times for " + fmtDay(date);
    slotsEl.innerHTML = SLOT_TIMES.map(function (t, idx) {
      var taken = isTaken(date, idx);
      /* If the chosen day is today, also grey out times already past */
      if (!taken && state.dayIndex === 0) {
        var parts = t.match(/(\d+):(\d+) (AM|PM)/);
        var hour = Number(parts[1]) % 12 + (parts[3] === "PM" ? 12 : 0);
        var slotDate = new Date(date); slotDate.setHours(hour, Number(parts[2]), 0, 0);
        if (slotDate <= new Date()) { taken = true; }
      }
      var selected = state.time === t;
      return '<button type="button" class="slot" data-time="' + esc(t) + '" ' +
        (taken ? "disabled" : 'aria-pressed="' + selected + '"') +
        ' aria-label="' + esc(t) + (taken ? ", unavailable" : "") + '">' +
        esc(t) + (taken ? '<span class="taken">Taken</span>' : "") + "</button>";
    }).join("");
    slotsEl.querySelectorAll(".slot:not(:disabled)").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.time = btn.getAttribute("data-time");
        $("err2").textContent = "";
        renderSlots();
      });
    });
  }
  function selectDay(idx) {
    if (state.dayIndex !== idx) { state.time = null; }
    state.dayIndex = idx;
    state.date = dates[idx];
    $("err2").textContent = "";
    renderDays();
    renderSlots();
  }
  renderDays();
  renderSlots();
  $("toStep3").addEventListener("click", function () {
    if (state.dayIndex === null) {
      $("err2").textContent = "Please pick a day first.";
      var firstDay = daysEl.querySelector(".day"); if (firstDay) { firstDay.focus(); }
      return;
    }
    if (!state.time) {
      $("err2").textContent = "Please pick an available time for " + fmtDay(state.date) + ".";
      var firstSlot = slotsEl.querySelector(".slot:not(:disabled)");
      if (firstSlot) { firstSlot.focus(); }
      return;
    }
    goTo(3);
  });

  /* ---------- Step 3: details + validation ---------- */
  function renderSummaryMini() {
    $("summaryMini").innerHTML =
      "Booking <strong>" + esc(state.service) + "</strong> (" + state.mins +
      " min, $" + state.price + " example) on <strong>" + esc(fmtDay(state.date)) +
      "</strong> at <strong>" + esc(state.time) + "</strong>. " +
      "Wrong? Use the Back button to change it.";
  }
  $("fNotes").addEventListener("input", function () {
    $("notesCount").textContent = String(this.value.length);
  });
  ["fName", "fEmail", "fPhone"].forEach(function (id) {
    $(id).addEventListener("input", function () { this.removeAttribute("aria-invalid"); });
  });

  function validate() {
    var name = $("fName").value.trim();
    var email = $("fEmail").value.trim();
    var phone = $("fPhone").value.trim();
    var ok = true, firstBad = null;

    if (name.length < 2) {
      $("errName").textContent = "Please enter your name (at least 2 characters).";
      $("fName").setAttribute("aria-invalid", "true"); ok = false; firstBad = $("fName");
    } else { $("errName").textContent = ""; }

    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
    var phoneDigits = phone.replace(/\D/g, "");
    var phoneOk = phoneDigits.length >= 7 && phoneDigits.length <= 15;
    var contactMsg = "";
    if (!email && !phone) {
      contactMsg = "Please add an email or a phone number so the (fictional) studio could reach you.";
    } else if (email && !emailOk) {
      contactMsg = "That email does not look complete — check for an @ and a domain, or use a phone number instead.";
    } else if (phone && !phoneOk) {
      contactMsg = "That phone number looks too short — please include the area code, or use an email instead.";
    }
    $("errContact").textContent = contactMsg;
    if (contactMsg) {
      ok = false;
      var badField = (email && !emailOk) ? $("fEmail") : $("fPhone");
      badField.setAttribute("aria-invalid", "true");
      if (!firstBad) { firstBad = badField; }
    }
    if (firstBad) { firstBad.focus(); }
    return ok ? { name: name, email: email, phone: phone, notes: $("fNotes").value.trim() } : null;
  }

  /* ---------- Step 4: simulated confirmation ---------- */
  function makeRef(details) {
    var raw = state.service + state.date.toDateString() + state.time + details.name + Date.now();
    var hash = 0;
    for (var i = 0; i < raw.length; i++) { hash = ((hash << 5) - hash + raw.charCodeAt(i)) | 0; }
    var chars = "ABCDEFGHJKMNPQRSTUVWXYZ23456789", code = "";
    var n = Math.abs(hash);
    for (var j = 0; j < 6; j++) { code += chars[n % chars.length]; n = Math.floor(n / chars.length) + j * 7; }
    return "DEMO-" + code;
  }
  $("detailsForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var details = validate();
    if (!details) { return; }
    var rows = [
      ["Service", state.service],
      ["When", fmtDay(state.date) + " at " + state.time],
      ["Duration", state.mins + " minutes"],
      ["Example price", "$" + state.price + " (example — pay at the studio in a real version)"],
      ["Name", details.name],
      ["Contact", details.email || details.phone]
    ];
    if (details.email && details.phone) { rows.push(["Also", details.phone]); }
    if (details.notes) { rows.push(["Notes", details.notes]); }
    $("confirmList").innerHTML = rows.map(function (r) {
      return "<div><dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd></div>";
    }).join("");
    $("refCode").textContent = makeRef(details);
    goTo(4);
  });

  $("startOver").addEventListener("click", function () {
    state = { service: null, mins: null, price: null, dayIndex: null, date: null, time: null };
    serviceBtns.forEach(function (b) { b.setAttribute("aria-checked", "false"); });
    $("detailsForm").reset();
    $("notesCount").textContent = "0";
    $("err1").textContent = ""; $("err2").textContent = "";
    $("errName").textContent = ""; $("errContact").textContent = "";
    renderDays(); renderSlots();
    goTo(1);
  });
})();
