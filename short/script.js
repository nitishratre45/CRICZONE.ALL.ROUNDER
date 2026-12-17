(() => {
  const $ = (id) => document.getElementById(id);
  const form = $("short-form"), urlInput = $("long-url"), codeInput = $("custom-code");
  const button = $("create-btn"), error = $("form-error"), result = $("result-card");
  const shortLink = $("short-link"), copyButton = $("copy-btn");
  const origin = window.location.origin;
  $("origin-prefix").textContent = origin.replace(/^https?:\/\//, "") + "/s/";
  $("year").textContent = new Date().getFullYear();

  const showError = (message) => { error.textContent = message; };
  const validDestination = (value) => {
    try { const u = new URL(value); return ["http:", "https:"].includes(u.protocol) && !u.username && !u.password; }
    catch { return false; }
  };
  const setBusy = (busy) => { button.disabled = busy; button.querySelector("span").textContent = busy ? "Creating…" : "Create link"; };

  form.addEventListener("submit", async (event) => {
    event.preventDefault(); showError("");
    const destination = urlInput.value.trim(), customCode = codeInput.value.trim();
    if (!validDestination(destination)) return showError("Enter a valid destination URL beginning with https:// or http://.");
    if (customCode && !/^[a-zA-Z0-9-]{3,32}$/.test(customCode)) return showError("Alias must be 3–32 characters using letters, numbers or hyphens.");
    setBusy(true);
    try {
      const response = await fetch("/api/short", {
        method: "POST", headers: {"Content-Type":"application/json"},
        body: JSON.stringify({url:destination, customCode})
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "Could not create your link. Please try again.");
      const link = data.shortUrl;
      shortLink.href = link; shortLink.textContent = link;
      $("destination-label").textContent = destination;
      const qr = "https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=8&data=" + encodeURIComponent(link);
      $("qr-image").src = qr; $("qr-download").href = qr;
      result.hidden = false;
      result.scrollIntoView({behavior:"smooth",block:"nearest"});
    } catch (e) { showError(e.message || "Something went wrong. Please try again."); }
    finally { setBusy(false); }
  });

  copyButton.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(shortLink.href); copyButton.textContent = "Copied ✓"; }
    catch { copyButton.textContent = "Select link above"; }
    setTimeout(() => copyButton.textContent = "Copy link", 1800);
  });
  $("reset-btn").addEventListener("click", () => {
    result.hidden = true; form.reset(); showError(""); urlInput.focus();
  });
})();