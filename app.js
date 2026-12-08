/* ==========================================================================
   Isla's 4th Birthday — Interactive RSVP, Calendar Invite & Video Previews
   ========================================================================== */

(function () {
  "use strict";

  const form = document.getElementById("rsvp-form");
  const attendingRadios = document.querySelectorAll('input[name="attending"]');
  const choiceCards = document.querySelectorAll(".choice-card");
  const attendingDetails = document.getElementById("attending-details");
  const formError = document.getElementById("form-error");
  const submitBtn = document.getElementById("rsvp-submit-btn");
  const confirmationBox = document.getElementById("rsvp-confirmation");
  const confirmHeading = document.getElementById("confirm-heading");
  const confirmSubtext = document.getElementById("confirm-subtext");
  const confirmSummary = document.getElementById("confirm-summary");
  const syncNote = document.getElementById("sync-note");
  const resetBtn = document.getElementById("rsvp-reset-btn");

  function syncAttendanceUI() {
    const selected = document.querySelector('input[name="attending"]:checked');
    const isYes = !selected || selected.value === "yes";

    choiceCards.forEach((card) => {
      const radio = card.querySelector('input[type="radio"]');
      card.classList.toggle("selected", Boolean(radio && radio.checked));
    });

    if (attendingDetails) {
      attendingDetails.classList.toggle("is-hidden", !isYes);
    }
  }

  attendingRadios.forEach((radio) => {
    radio.addEventListener("change", syncAttendanceUI);
  });
  syncAttendanceUI();

  document.querySelectorAll(".stepper").forEach((stepper) => {
    const input = stepper.querySelector(".stepper-input");
    const minus = stepper.querySelector('[data-action="decrement"]');
    const plus = stepper.querySelector('[data-action="increment"]');
    const min = Number(input.min || 0);
    const max = Number(input.max || 12);

    function syncStepper() {
      const clamped = Math.min(max, Math.max(min, Number(input.value) || min));
      input.value = String(clamped);
      minus.disabled = clamped <= min;
      plus.disabled = clamped >= max;
      minus.style.opacity = minus.disabled ? "0.4" : "1";
      minus.style.cursor = minus.disabled ? "not-allowed" : "pointer";
    }

    minus.addEventListener("click", () => {
      input.value = String((Number(input.value) || min) - 1);
      syncStepper();
    });

    plus.addEventListener("click", () => {
      input.value = String((Number(input.value) || min) + 1);
      syncStepper();
    });

    input.addEventListener("change", syncStepper);
    input.addEventListener("blur", syncStepper);
    syncStepper();
  });

  function trackEvent(eventName, params) {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, params || {});
    }
  }

  document.querySelectorAll("[data-video-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.videoToggle;
      const videoId = btn.dataset.videoId;
      const title = btn.dataset.videoTitle || "Performer video preview";
      const container = document.getElementById(targetId);
      if (!container) return;

      const isOpen = !container.hidden;
      if (isOpen) {
        container.innerHTML = "";
        container.hidden = true;
        btn.setAttribute("aria-expanded", "false");
        btn.textContent = btn.dataset.labelClosed || "Watch Preview";
      } else {
        container.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(
          videoId
        )}?rel=0" title="${title.replace(/"/g, "&quot;")}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
        container.hidden = false;
        btn.setAttribute("aria-expanded", "true");
        btn.textContent = "Hide Preview";
        trackEvent("preview_video", { video_title: title });
      }
    });
  });

  function downloadCalendarInvite() {
    trackEvent("download_ics_calendar");
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Isla 4th Birthday//Party RSVP//EN",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      "UID:isla-4th-birthday-20270109@danville",
      "DTSTAMP:20261207T042600Z",
      "DTSTART:20270109T190000Z",
      "DTEND:20270109T223000Z",
      "SUMMARY:Isla's 4th Birthday — A Celebration of the Theatre",
      "LOCATION:Village Theatre & Art Gallery\\, 233 Front St\\, Danville\\, CA 94526",
      "DESCRIPTION:Calling all stars\\, dancers\\, and dragon-tamers! Join us for a one-day-only show starring Isla Fitzgibbon.\\n\\nAll children from Primrose School of Danville and all siblings are warmly welcome! (Adult attendance required.)\\n\\nWHAT'S ON STAGE:\\n11:00 – 11:30 AM (Opening Curtain) — Storybook Guests & Lobby Fun: Cinderella and Rapunzel will kick off the celebrations with facepainting and balloon animals.\\n11:30 AM – 12:30 PM (Act I) — Live Music & Dance Concert (Octopretzel): Live music and dance-along concert by local favorite kids' band\\, Octopretzel.\\n12:30 – 1:00 PM (Intermission) — Pizza Break\\n1:00 – 1:45 PM (Act II) — Puppet Show: The Tale of the Dragon's Tail: Live on stage performance by Puppet Art Theater — Princess Penny returns home to solve a funny royal mystery about a dragon in the hills!\\n1:45 – 2:30 PM (Grand Finale) — Sing Happy Birthday\\, Cake & Goodbyes: Finish the epic party with singing and cake!\\n\\nCostume Call (Optional): Kids are welcome to come dressed as their favorite character\\, but should be able to dance around!\\n\\nEvent page & RSVP: https://isla-4-birthday.web.app/",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Isla-4th-Birthday-Party.ics";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  document.querySelectorAll("[data-calendar-download]").forEach((btn) => {
    btn.addEventListener("click", downloadCalendarInvite);
  });

  const gcalParams = new URLSearchParams({
    action: "TEMPLATE",
    text: "Isla's 4th Birthday — A Celebration of the Theatre",
    dates: "20270109T190000Z/20270109T223000Z",
    ctz: "America/Los_Angeles",
    location: "Village Theatre & Art Gallery, 233 Front St, Danville, CA 94526",
    details: [
      "Calling all stars, dancers, and dragon-tamers! Join us for a one-day-only show starring Isla Fitzgibbon.",
      "",
      "All children from Primrose School of Danville and all siblings are warmly welcome! (Adult attendance required.)",
      "",
      "WHAT'S ON STAGE:",
      "11:00 – 11:30 AM (Opening Curtain) — Storybook Guests & Lobby Fun: Cinderella and Rapunzel will kick off the celebrations with facepainting and balloon animals.",
      "11:30 AM – 12:30 PM (Act I) — Live Music & Dance Concert (Octopretzel): Live music and dance-along concert by local favorite kids' band, Octopretzel.",
      "12:30 – 1:00 PM (Intermission) — Pizza Break",
      "1:00 – 1:45 PM (Act II) — Puppet Show: The Tale of the Dragon's Tail: Live on stage performance by Puppet Art Theater — Princess Penny returns home to solve a funny royal mystery about a dragon in the hills!",
      "1:45 – 2:30 PM (Grand Finale) — Sing Happy Birthday, Cake & Goodbyes: Finish the epic party with singing and cake!",
      "",
      "Costume Call (Optional): Kids are welcome to come dressed as their favorite character, but should be able to dance around!",
      "",
      "Event page & RSVP: https://isla-4-birthday.web.app/",
    ].join("\n"),
  });
  const gcalUrl = `https://calendar.google.com/calendar/render?${gcalParams.toString()}`;
  document.querySelectorAll("[data-google-calendar]").forEach((link) => {
    link.href = gcalUrl;
    link.addEventListener("click", () => trackEvent("add_to_google_calendar"));
  });

  function launchConfetti() {
    const canvas = document.getElementById("confetti-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = [
      "#E63946",
      "#FF8A4C",
      "#F5C542",
      "#1DB9A6",
      "#38BDF8",
      "#5B6EE1",
      "#C41E3A",
    ];

    const pieces = Array.from({ length: 85 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * canvas.height * 0.35,
      size: 6 + Math.random() * 7,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 3.2,
      vy: 2.5 + Math.random() * 3.8,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.16,
      shape: Math.random() > 0.45 ? "rect" : "circle",
    }));

    let frame = 0;
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vRot;
        p.vy += 0.035;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, 1 - frame / 150);
        if (p.shape === "circle") {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
        }
        ctx.restore();
      });

      frame += 1;
      if (frame < 155) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }

    requestAnimationFrame(tick);
  }

  function showError(msg) {
    formError.textContent = msg;
    formError.hidden = false;
  }

  function clearError() {
    formError.textContent = "";
    formError.hidden = true;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderConfirmation(payload, syncedToSheet) {
    const isYes = payload.attending === "yes";
    confirmHeading.textContent = isYes
      ? "Hooray — we can’t wait to celebrate with you!"
      : "Thank you for letting us know";
    confirmSubtext.textContent = isYes
      ? `Your RSVP for Isla’s 4th Birthday is saved. We’ll send any party reminders to ${payload.contact}.`
      : "We’ll miss seeing you at Village Theatre, and we so appreciate you replying!";

    const rows = [
      ["Response", isYes ? "Yes, we'll be there!" : "Sorry, can't make it"],
      ["Parent / Guardian", payload.parentName],
      ["Email or Mobile", payload.contact],
    ];

    if (isYes) {
      rows.push(["Adults", String(payload.adults)]);
      rows.push(["Children", String(payload.children)]);
      if (payload.childrenNames) rows.push(["Children's Names", payload.childrenNames]);
    }
    if (payload.notes) {
      rows.push(["Note", payload.notes]);
    }

    confirmSummary.innerHTML = rows
      .map(
        ([label, val]) =>
          `<div class="confirm-summary-row"><span class="confirm-summary-label">${escapeHtml(
            label
          )}</span><span class="confirm-summary-value">${escapeHtml(
            val
          )}</span></div>`
      )
      .join("");

    syncNote.textContent = syncedToSheet
      ? "Recorded directly to the party RSVP Google Sheet."
      : "Preview mode: saved locally in your browser. Add your Google Apps Script URL in config.js to sync live to Google Sheets.";

    form.hidden = true;
    confirmationBox.hidden = false;
    confirmationBox.scrollIntoView({ behavior: "smooth", block: "center" });

    if (isYes) {
      launchConfetti();
    }
  }

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      clearError();

      const attending =
        document.querySelector('input[name="attending"]:checked')?.value || "yes";
      const parentName = document.getElementById("parent-name").value.trim();
      const contact = document.getElementById("contact").value.trim();
      const adults =
        attending === "yes"
          ? Math.max(0, Number(document.getElementById("adults").value || 0))
          : 0;
      const children =
        attending === "yes"
          ? Math.max(0, Number(document.getElementById("children").value || 0))
          : 0;
      const childrenNames = document.getElementById("children-names").value.trim();
      const notes = document.getElementById("notes").value.trim();

      if (!parentName) {
        showError("Please enter your name so we know who is RSVPing.");
        document.getElementById("parent-name").focus();
        return;
      }

      if (!contact) {
        showError(
          "Please include an email address or mobile number for party reminders."
        );
        document.getElementById("contact").focus();
        return;
      }

      if (attending === "yes" && adults < 1) {
        showError("Please include at least 1 adult (adult attendance is required).");
        return;
      }

      const payload = {
        attending,
        parentName,
        contact,
        adults,
        children,
        childrenNames: attending === "yes" ? childrenNames : "",
        notes,
        submittedAt: new Date().toISOString(),
      };

      submitBtn.disabled = true;
      const originalLabel = submitBtn.textContent;
      submitBtn.textContent = "Sending RSVP...";

      const scriptUrl =
        (window.PARTY_CONFIG && window.PARTY_CONFIG.googleAppsScriptUrl) || "";

      try {
        let syncedToSheet = false;

        if (scriptUrl && scriptUrl.startsWith("https://script.google.com/")) {
          await fetch(scriptUrl, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify(payload),
          });
          syncedToSheet = true;
        } else {
          const existing = JSON.parse(
            localStorage.getItem("isla_birthday_rsvps") || "[]"
          );
          existing.push(payload);
          localStorage.setItem("isla_birthday_rsvps", JSON.stringify(existing));
        }

        trackEvent("rsvp_submitted", { attending: payload.attending });
        renderConfirmation(payload, syncedToSheet);
      } catch (err) {
        showError(
          "We had trouble sending your RSVP. Please check your connection and try again."
        );
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalLabel;
      }
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      form.reset();
      syncAttendanceUI();
      clearError();
      confirmationBox.hidden = true;
      form.hidden = false;
    });
  }
})();
