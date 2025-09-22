function getWineTips() {
  const wine = document.getElementById("wineInput").value.trim();
  const result = document.getElementById("result");
  if (!wine) {
    result.innerHTML = "<p>Please enter a wine name.</p>";
    return;
  }
  result.innerHTML = `
    <h3>${wine}</h3>
    <p>👃 Check smell: fruity, earthy, or oaky. Bad if vinegar/nail polish.</p>
    <p>👀 Look at color: rich red, not brown or dull.</p>
    <p>👅 Taste: balanced, not flat or sour.</p>
    <p>🕒 Finish within 3–5 days, refrigerate with cork.</p>
  `;
}

function saveFavorite() {
  const wine = document.getElementById("wineInput").value.trim();
  if (!wine) return;
  const favoritesList = document.getElementById("favorites");
  const li = document.createElement("li");
  li.textContent = wine;
  favoritesList.appendChild(li);
}

// Register service worker
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js");
  });
}
