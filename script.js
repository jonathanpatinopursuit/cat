const gallery = document.getElementById("gallery");
const refreshBtn = document.getElementById("refresh-btn");
const countInput = document.getElementById("count-input");

const FAVORITES_KEY = "cat-gallery-favorites";

function loadFavorites() {
  try {
    return JSON.parse(localStorage.getItem(FAVORITES_KEY)) || [];
  } catch {
    return [];
  }
}

function saveFavorites(favorites) {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}

function isFavorite(url) {
  return loadFavorites().includes(url);
}

function toggleFavorite(url) {
  const favorites = loadFavorites();
  const index = favorites.indexOf(url);
  if (index === -1) {
    favorites.push(url);
  } else {
    favorites.splice(index, 1);
  }
  saveFavorites(favorites);
  return index === -1;
}

function catImageUrl() {
  // A random query string keeps the browser from caching every "random" cat as the same image.
  return `https://cataas.com/cat?json=false&_=${Date.now()}-${Math.random()}`;
}

function createCatCard() {
  const url = catImageUrl();

  const card = document.createElement("div");
  card.className = "cat-card";

  const img = document.createElement("img");
  img.src = url;
  img.alt = "A random cat";
  img.loading = "lazy";

  const favoriteBtn = document.createElement("button");
  favoriteBtn.className = "favorite-btn";
  favoriteBtn.type = "button";
  favoriteBtn.setAttribute("aria-label", "Toggle favorite");
  favoriteBtn.textContent = isFavorite(url) ? "♥" : "♡";
  if (isFavorite(url)) favoriteBtn.classList.add("is-favorite");

  favoriteBtn.addEventListener("click", () => {
    const nowFavorite = toggleFavorite(url);
    favoriteBtn.textContent = nowFavorite ? "♥" : "♡";
    favoriteBtn.classList.toggle("is-favorite", nowFavorite);
  });

  card.appendChild(img);
  card.appendChild(favoriteBtn);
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
