(function () {
  var forms = document.querySelectorAll("[data-inquiry-form]");
  forms.forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.reportValidity()) return;

      var data = new FormData(form);
      var name = String(data.get("name") || "").trim();
      var email = String(data.get("email") || "").trim();
      var company = String(data.get("company") || "").trim();
      var message = String(data.get("message") || "").trim();
      var status = form.querySelector(".form-status");
      var endpoint = form.getAttribute("data-endpoint");

      var subject = company
        ? "Pipedream inquiry: " + company + " (" + name + ")"
        : "Pipedream inquiry from " + name;
      var bodyLines = [
        "Name: " + name,
        "Email: " + email,
        company ? "Company: " + company : null,
        "",
        message
      ].filter(function (line) { return line !== null; });
      var bodyText = bodyLines.join("\n");

      if (endpoint) {
        var btn = form.querySelector("button[type='submit']");
        if (btn) btn.disabled = true;
        fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name: name, email: email, company: company, message: message, source: window.location.href })
        })
          .then(function (res) {
            if (!res.ok) throw new Error("Request failed");
            form.reset();
            if (status) {
              status.textContent = "Message sent. We will reply shortly.";
              status.hidden = false;
            }
          })
          .catch(function () {
            if (status) {
              status.textContent = "Could not send automatically. Email seth@pipedream.ventures directly.";
              status.hidden = false;
            }
          })
          .finally(function () {
            if (btn) btn.disabled = false;
          });
        return;
      }

      var mailtoUrl =
        "mailto:seth@pipedream.ventures?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(bodyText);

      if (status) {
        status.innerHTML = "";
        var text = document.createElement("span");
        text.textContent = "Opening your mail app to send to seth@pipedream.ventures.";
        var copyBtn = document.createElement("button");
        copyBtn.type = "button";
        copyBtn.className = "btn btn--sm";
        copyBtn.textContent = "Copy note";
        copyBtn.addEventListener("click", function () {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(bodyText).then(function () {
              copyBtn.textContent = "Copied";
            });
          }
        });
        status.appendChild(text);
        status.appendChild(copyBtn);
        status.hidden = false;
      }

      window.location.href = mailtoUrl;
    });
  });
})();
