(async () => {
  try {
    const url = "https://raw.githubusercontent.com/anbuinfosec/nvdia-key-gen/main/src/console.js";

    const response = await fetch(url, {
      cache: "no-store"
    });

    if (!response.ok) {
      throw new Error(`Download failed: HTTP ${response.status}`);
    }

    const code = await response.text();

    console.log("Downloaded console.js:", code.length, "characters");

    const script = document.createElement("script");
    script.textContent = code;
    document.documentElement.appendChild(script);
    script.remove();

  } catch (error) {
    console.error("[AnbuSoft]", error);
  }
})();