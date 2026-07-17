const gallery = document.getElementById("gallery");
const refreshBtn = document.getElementById("refresh-btn");
const countInput = document.getElementById("count-input");

function catImageUrl() {
  // A random query string keeps the browser from caching every "random" cat as the same image.
  return `https://cataas.com/cat?json=false&_=${Date.now()}-${Math.random()}`;
}

function createCatCard() {
  const card = document.createElement("div");
  card.className = "cat-card";

  const img = document.createElement("img");
  img.src = catImageUrl();
  img.alt = "A random cat";
  img.loading = "lazy";

  card.appendChild(img);
  return card;
}

function renderCats(count) {
  gallery.innerHTML = "";
  for (let i = 0; i < count; i++) {
    gallery.appendChild(createCatCard());
  }
}

function loadCats() {
  const count = Math.min(Math.max(parseInt(countInput.value, 10) || 1, 1), 20);
  refreshBtn.disabled = true;
  refreshBtn.textContent = "Loading...";

  renderCats(count);

  refreshBtn.disabled = false;
  refreshBtn.textContent = "Get New Cats";
}

refreshBtn.addEventListener("click", loadCats);

loadCats();
