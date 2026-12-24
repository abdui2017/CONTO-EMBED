(() => {
  "use strict";

  const SDK_URL = "https://abdui2017.github.io/CONTO-EMBED/conto.js";
  const nameInput = document.getElementById("project-name");
  const checks = [...document.querySelectorAll(".toggles input")];
  const snippet = document.getElementById("snippet");
  const output = document.getElementById("demo-output");

  const safeText = value => String(value || "").replace(/[<>&"]/g, "");

  function renderSnippet() {
    const selected = checks.filter(item => item.checked).map(item => item.value);
    const name = safeText(nameInput.value) || "My website";
    const lines = [
      "<!doctype html>",
      '<html lang="en">',
      "<head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><title>" + name + "</title></head>",
      "<body>",
      "<!-- " + name + " · powered by CONTO EMBED -->",
      '<script src="' + SDK_URL + '"><\/script>',
      "<h1>" + name + "</h1>"
    ];

    if (selected.includes("camera")) {
      lines.push('<button id="conto-camera">Enable camera</button>');
      lines.push('<video id="conto-camera-preview" autoplay playsinline muted style="max-width:100%"></video>');
    }
    if (selected.includes("microphone")) lines.push('<button id="conto-mic">Enable microphone</button>');
    if (selected.includes("location")) lines.push('<button id="conto-location">Get my location</button>');
    if (selected.includes("notifications")) lines.push('<button id="conto-notify">Enable notifications</button>');
    if (selected.includes("screen")) lines.push('<button id="conto-screen">Share screen</button>');
    lines.push('<pre id="conto-output" aria-live="polite"></pre>');
    lines.push("<script>");
    lines.push("const conto = window.CONTO;");
    lines.push("const out = document.getElementById('conto-output');");
    lines.push("async function run(task) { try { const result = await task(); out.textContent = typeof result === 'string' ? result : JSON.stringify(result && result.coords ? result.coords : result); return result; } catch (error) { out.textContent = error.name + ': ' + error.message; } }");

    if (selected.includes("camera")) {
      lines.push("document.getElementById('conto-camera').addEventListener('click', async () => { const stream = await run(() => conto.requestCamera()); if (stream) document.getElementById('conto-camera-preview').srcObject = stream; });");
    }
    if (selected.includes("microphone")) {
      lines.push("document.getElementById('conto-mic').addEventListener('click', async () => { const stream = await run(() => conto.requestMicrophone()); if (stream) out.textContent = 'Microphone enabled. Close it when finished.'; });");
    }
    if (selected.includes("location")) {
      lines.push("document.getElementById('conto-location').addEventListener('click', () => run(() => conto.getLocation()));");
    }
    if (selected.includes("notifications")) {
      lines.push("document.getElementById('conto-notify').addEventListener('click', async () => { const permission = await run(() => conto.requestNotifications()); if (permission === 'granted') new Notification('Hello from CONTO EMBED'); });");
    }
    if (selected.includes("screen")) {
      lines.push("document.getElementById('conto-screen').addEventListener('click', async () => { const stream = await run(() => conto.shareScreen()); if (stream) stream.getVideoTracks()[0].addEventListener('ended', () => { out.textContent = 'Screen sharing stopped.'; }); });");
    }
    if (selected.includes("api")) {
      lines.push("// Example API call: run(() => conto.apiRequest('/api/example').then(response => response.json()));");
    }
    lines.push("<\/script>", "</body>", "</html>");
    snippet.textContent = lines.join("\n");
  }

  nameInput.addEventListener("input", renderSnippet);
  checks.forEach(item => item.addEventListener("change", renderSnippet));
  renderSnippet();

  document.getElementById("copy-code").addEventListener("click", async () => {
    const button = document.getElementById("copy-code");
    try {
      await navigator.clipboard.writeText(snippet.textContent);
      button.textContent = "COPIED ✓";
    } catch {
      button.textContent = "SELECT & COPY";
      const range = document.createRange();
      range.selectNodeContents(snippet);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    }
    setTimeout(() => button.textContent = "COPY CODE ↗", 1800);
  });

  document.querySelectorAll("[data-demo]").forEach(button => {
    button.addEventListener("click", async () => {
      output.textContent = "Waiting for browser permission…";
      try {
        const kind = button.dataset.demo;
        if (kind === "camera") {
          const stream = await CONTO.requestCamera();
          CONTO.stopStream(stream);
          output.textContent = "Camera permission granted. Demo stream stopped safely.";
        } else if (kind === "location") {
          const position = await CONTO.getLocation();
          output.textContent = "Location received (accuracy: " + Math.round(position.coords.accuracy) + "m).";
        } else {
          output.textContent = "Notification permission: " + await CONTO.requestNotifications() + ".";
        }
      } catch (error) {
        output.textContent = error.name + ": " + error.message;
      }
    });
  });
})();