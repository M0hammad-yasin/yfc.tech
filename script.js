/* YFC TECH landing page interactions.
   No backend yet: forms validate in the browser, then open WhatsApp
   (or offer email) with the details filled in for the visitor to send. */
(function () {
  "use strict";

  var WHATSAPP_NUMBER = "923555359164";
  var CONTACT_EMAIL = "yfc.techh@gmail.com";

  /* ---------- Header state on scroll ---------- */
  var header = document.getElementById("siteHeader");
  function onScroll() {
    header.classList.toggle("scrolled", window.scrollY > 24);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  var menuToggle = document.getElementById("menuToggle");
  var mobileNav = document.getElementById("mobileNav");

  function setMenu(open) {
    mobileNav.hidden = !open;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  menuToggle.addEventListener("click", function () {
    setMenu(mobileNav.hidden);
  });
  mobileNav.addEventListener("click", function (event) {
    if (event.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !mobileNav.hidden) {
      setMenu(false);
      menuToggle.focus();
    }
  });

  /* ---------- Service CTAs preselect the contact dropdown ---------- */
  var serviceSelect = document.getElementById("contactService");
  document.querySelectorAll("[data-service]").forEach(function (link) {
    link.addEventListener("click", function () {
      var value = link.getAttribute("data-service");
      if (serviceSelect && value) serviceSelect.value = value;
    });
  });

  /* ---------- Before / after comparison slider ---------- */
  var compare = document.getElementById("compare");
  var compareAfter = document.getElementById("compareAfter");
  var compareHandle = document.getElementById("compareHandle");
  var compareRange = document.getElementById("compareRange");

  function setCompare(percent) {
    var clamped = Math.max(0, Math.min(100, percent));
    compareAfter.style.clipPath = "inset(0 0 0 " + clamped + "%)";
    compareHandle.style.left = clamped + "%";
    compareRange.value = String(Math.round(clamped));
    compareRange.setAttribute(
      "aria-valuetext",
      Math.round(clamped) + "% of the redesigned website shown"
    );
  }
  if (compare && compareRange) {
    setCompare(55);
    compareRange.addEventListener("input", function () {
      setCompare(Number(compareRange.value));
    });
    var dragging = false;
    function percentFromEvent(event) {
      var rect = compare.getBoundingClientRect();
      return ((event.clientX - rect.left) / rect.width) * 100;
    }
    compare.addEventListener("pointerdown", function (event) {
      dragging = true;
      compare.setPointerCapture(event.pointerId);
      setCompare(percentFromEvent(event));
    });
    compare.addEventListener("pointermove", function (event) {
      if (dragging) setCompare(percentFromEvent(event));
    });
    ["pointerup", "pointercancel"].forEach(function (type) {
      compare.addEventListener(type, function () { dragging = false; });
    });
  }

  /* ---------- Chatbot demonstration (scripted, fictional business) ---------- */
  var demoMessages = document.getElementById("demoMessages");
  var demoForm = document.getElementById("demoForm");
  var demoInput = document.getElementById("demoInput");
  var demoChips = document.getElementById("demoChips");
  var demoStep = 0;

  function addBubble(text, who) {
    var bubble = document.createElement("p");
    bubble.className = "bubble " + (who === "user" ? "bubble-in" : "bubble-out");
    bubble.textContent = text;
    demoMessages.appendChild(bubble);
    demoMessages.scrollTop = demoMessages.scrollHeight;
    return bubble;
  }

  function assistantReply(question) {
    var q = question.toLowerCase();
    if (/(weekend|appointment|book|consultation|visit)/.test(q)) {
      demoStep = 1;
      return "I'd be happy to help. Which service are you interested in: a checkup, a consultation, or something else?";
    }
    if (demoStep === 1 && /(checkup|consultation|cleaning|implant|whitening|other|something)/.test(q)) {
      demoStep = 2;
      return "Great, I can help you submit an appointment request. May I have your preferred date?";
    }
    if (demoStep === 2) {
      demoStep = 3;
      return "Thank you. In a live setup I would now collect your name and phone number, then pass the request to the clinic team to confirm. This demonstration does not collect or store anything you type.";
    }
    if (/(service|offer|treatment|price|cost|much)/.test(q)) {
      return "BrightSmile offers checkups and cleaning, implants, whitening and general family dentistry. I can also explain what each visit involves, or help you request an appointment.";
    }
    if (/(hour|open|close|when)/.test(q)) {
      return "The clinic is open Monday to Friday, 9am to 6pm, with Saturday appointments by request. Would you like help requesting a time?";
    }
    if (/(human|person|call|phone|real|staff|team)/.test(q)) {
      return "Of course. I can hand this conversation to a team member with a summary of what you asked, so you do not have to repeat yourself. In a live setup, the team would reply here or by phone.";
    }
    if (/(hello|hi|hey)/.test(q)) {
      return "Hello. Ask me about appointments, services or opening hours, and I will point you in the right direction.";
    }
    if (/(thank|thanks|great|perfect)/.test(q)) {
      return "You are welcome. Is there anything else about the clinic I can help with?";
    }
    return "I can help with appointments, services and opening hours in this demonstration. For anything else, a live assistant would collect your details and hand the question to the team.";
  }

  function sendDemoMessage(text) {
    var trimmed = text.trim();
    if (!trimmed) return;
    addBubble(trimmed, "user");
    var typing = addBubble("Typing...", "assistant");
    window.setTimeout(function () {
      typing.textContent = assistantReply(trimmed);
      demoMessages.scrollTop = demoMessages.scrollHeight;
    }, 650);
  }

  if (demoForm) {
    demoForm.addEventListener("submit", function (event) {
      event.preventDefault();
      sendDemoMessage(demoInput.value);
      demoInput.value = "";
      demoInput.focus();
    });
  }
  if (demoChips) {
    demoChips.addEventListener("click", function (event) {
      var chip = event.target.closest("[data-q]");
      if (chip) sendDemoMessage(chip.getAttribute("data-q"));
    });
  }

  /* ---------- Form validation + WhatsApp / email handoff ---------- */
  function isEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
  }
  function isUrl(value) {
    var v = value.trim();
    if (!v) return false;
    if (!/^https?:\/\//i.test(v)) v = "https://" + v;
    try {
      var url = new URL(v);
      return url.hostname.indexOf(".") !== -1;
    } catch (e) {
      return false;
    }
  }

  var validators = {
    required: function (value) { return value.trim().length > 0; },
    email: isEmail,
    url: isUrl
  };
  var messages = {
    required: "Please fill in this field.",
    email: "Enter a valid email address, like name@business.com.",
    url: "Enter your website address, like yourbusiness.com."
  };

  function validateField(field) {
    var rule = field.getAttribute("data-validate") || "required";
    var valid = validators[rule](field.value);
    var error = document.getElementById(field.id + "-error");
    field.setAttribute("aria-invalid", String(!valid));
    if (error) {
      error.textContent = valid ? "" : (field.getAttribute("data-error") || messages[rule]);
      error.hidden = valid;
    }
    return valid;
  }

  function wireForm(formId, statusId, buildMessage, subject) {
    var form = document.getElementById(formId);
    if (!form) return;
    var status = document.getElementById(statusId);
    var fields = Array.prototype.slice.call(
      form.querySelectorAll("input, select, textarea")
    );
    var touched = {};

    fields.forEach(function (field) {
      field.addEventListener("blur", function () {
        touched[field.id] = true;
        validateField(field);
      });
      field.addEventListener("input", function () {
        if (touched[field.id]) validateField(field);
      });
      field.addEventListener("change", function () {
        if (touched[field.id]) validateField(field);
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var firstInvalid = null;
      fields.forEach(function (field) {
        touched[field.id] = true;
        if (!validateField(field) && !firstInvalid) firstInvalid = field;
      });
      if (firstInvalid) {
        status.hidden = true;
        firstInvalid.focus();
        return;
      }

      var button = form.querySelector('button[type="submit"]');
      var originalLabel = button.textContent;
      button.disabled = true;
      button.textContent = "Preparing your message...";

      var message = buildMessage(form);
      var whatsappUrl =
        "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
      var mailtoUrl =
        "mailto:" + CONTACT_EMAIL +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(message);

      window.setTimeout(function () {
        window.open(whatsappUrl, "_blank", "noopener");
        button.disabled = false;
        button.textContent = originalLabel;
        status.innerHTML =
          "WhatsApp should now be open with your details filled in. " +
          "Press send there to deliver your message to YFC TECH. " +
          'If WhatsApp did not open, <a href="' + whatsappUrl +
          '" target="_blank" rel="noopener">open it here</a> or ' +
          '<a href="' + mailtoUrl + '">send the same details by email</a>.';
        status.hidden = false;
      }, 700);
    });
  }

  function fieldValue(form, name) {
    var el = form.elements[name];
    return el ? el.value.trim() : "";
  }

  /* Tag fields with their validation rule */
  [
    ["reviewBusiness", "required", "Please enter your business name."],
    ["reviewUrl", "url", "Enter your website address, like yourbusiness.com."],
    ["reviewEmail", "email", "Enter a valid email address so we can reply."],
    ["reviewConcern", "required", "Tell us briefly what concerns you about your website."],
    ["contactName", "required", "Please enter your full name."],
    ["contactBusiness", "required", "Please enter your business name."],
    ["contactEmail", "email", "Enter a valid email address so we can reply."],
    ["contactService", "required", "Please select the service you need."],
    ["contactMessage", "required", "Please describe your project briefly."]
  ].forEach(function (spec) {
    var el = document.getElementById(spec[0]);
    if (el) {
      el.setAttribute("data-validate", spec[1]);
      el.setAttribute("data-error", spec[2]);
    }
  });

  wireForm("reviewForm", "reviewStatus", function (form) {
    return [
      "Hello YFC TECH! I would like a free initial website review.",
      "",
      "Business name: " + fieldValue(form, "business"),
      "Website: " + fieldValue(form, "website"),
      "Contact email: " + fieldValue(form, "email"),
      "Main concern: " + fieldValue(form, "concern")
    ].join("\n");
  }, "Free website review request");

  wireForm("contactForm", "contactStatus", function (form) {
    return [
      "Hello YFC TECH! I would like to discuss a project.",
      "",
      "Name: " + fieldValue(form, "name"),
      "Business: " + fieldValue(form, "business"),
      "Email: " + fieldValue(form, "email"),
      "Service required: " + fieldValue(form, "service"),
      "Project description: " + fieldValue(form, "message")
    ].join("\n");
  }, "Project inquiry for YFC TECH");
})();
