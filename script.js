// =========================================
// TRIPORA — interactive travel experience
// =========================================

const destinations = [
  {id:1,name:"Amalfi Coast",country:"Italy",region:"Europe",type:"beach",price:890,rating:4.9,days:6,tag:"Coastal escape",description:"Colorful cliffside villages, hidden coves, and long lunches by the sea.",image:"https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1000&q=85"},
  {id:2,name:"Kyoto",country:"Japan",region:"Asia",type:"culture",price:1240,rating:4.9,days:7,tag:"Cultural favorite",description:"Quiet temples, lantern-lit streets, and timeless Japanese traditions.",image:"https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1000&q=85"},
  {id:3,name:"Swiss Alps",country:"Switzerland",region:"Europe",type:"nature",price:1590,rating:5.0,days:8,tag:"Mountain air",description:"Alpine trails, glassy lakes, and mountain views that stop you in your tracks.",image:"https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1000&q=85"},
  {id:4,name:"Marrakech",country:"Morocco",region:"Africa",type:"city",price:720,rating:4.8,days:5,tag:"Color & culture",description:"A sensory maze of souks, courtyards, spices, and rooftop sunsets.",image:"https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=1000&q=85"},
  {id:5,name:"Bali",country:"Indonesia",region:"Asia",type:"beach",price:980,rating:4.8,days:8,tag:"Island reset",description:"Tropical beaches, lush rice terraces, and slow island mornings.",image:"https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=85"},
  {id:6,name:"New York",country:"United States",region:"North America",type:"city",price:1380,rating:4.7,days:5,tag:"City energy",description:"Iconic skylines, neighborhood discoveries, and a city that never sits still.",image:"https://images.unsplash.com/photo-1518391846015-55a9cc003b25?auto=format&fit=crop&w=1000&q=85"},
  {id:7,name:"Santorini",country:"Greece",region:"Europe",type:"beach",price:1120,rating:4.9,days:6,tag:"Island views",description:"Whitewashed villages, blue horizons, and golden-hour moments.",image:"https://images.unsplash.com/photo-1533104816931-20fa691ff6ca?auto=format&fit=crop&w=1000&q=85"},
  {id:8,name:"Petra",country:"Jordan",region:"Middle East",type:"culture",price:850,rating:4.8,days:4,tag:"Ancient wonder",description:"Walk through rose-red canyons into one of the world's great historic sites.",image:"https://images.unsplash.com/photo-1579606032821-4e6161c81bd3?auto=format&fit=crop&w=1000&q=85"},
  {id:9,name:"Patagonia",country:"Argentina",region:"South America",type:"nature",price:1760,rating:5.0,days:9,tag:"Wild frontier",description:"Glaciers, rugged peaks, and wide-open landscapes for the bold-hearted.",image:"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85"}
];

const grid = document.getElementById("destinationGrid");
const filterTabs = document.getElementById("filterTabs");
const sortSelect = document.getElementById("sortSelect");
const noResults = document.getElementById("noResults");
const favoriteCount = document.getElementById("favoriteCount");
const bookingModal = document.getElementById("bookingModal");
const toast = document.getElementById("toast");

let activeFilter = "all";
let searchTerm = "";
let favorites = JSON.parse(localStorage.getItem("triporaFavorites")) || [];
let toastTimer;

// Safe image fallback in case a remote image is unavailable.
function imageFallback(imageElement) {
  imageElement.src = "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=80";
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function saveFavorites() {
  localStorage.setItem("triporaFavorites", JSON.stringify(favorites));
  favoriteCount.textContent = favorites.length;
}

function getVisibleDestinations() {
  let results = destinations.filter(place => {
    const matchesCategory = activeFilter === "all" || place.type === activeFilter;
    const searchable = `${place.name} ${place.country} ${place.region} ${place.type}`.toLowerCase();
    return matchesCategory && searchable.includes(searchTerm.toLowerCase());
  });

  if (sortSelect.value === "low") results.sort((a,b) => a.price - b.price);
  if (sortSelect.value === "high") results.sort((a,b) => b.price - a.price);
  if (sortSelect.value === "rating") results.sort((a,b) => b.rating - a.rating);
  return results;
}

function renderDestinations() {
  const results = getVisibleDestinations();
  grid.innerHTML = "";
  noResults.classList.toggle("hidden", results.length !== 0);

  results.forEach((place, index) => {
    const isFavorite = favorites.includes(place.id);
    const card = document.createElement("article");
    card.className = "destination-card";
    card.style.animationDelay = `${index * 65}ms`;
    card.innerHTML = `
      <div class="card-image-wrap">
        <img class="card-image" src="${place.image}" alt="${place.name}, ${place.country}" loading="lazy">
        <span class="card-tag">${place.tag}</span>
        <button class="favorite-btn ${isFavorite ? "saved" : ""}" data-favorite="${place.id}" aria-label="Toggle ${place.name} favorite">
          <i data-lucide="heart"></i>
        </button>
      </div>
      <div class="card-content">
        <p class="card-location"><i data-lucide="map-pin"></i>${place.country} · ${place.days} days</p>
        <div class="card-title-row"><h3>${place.name}</h3><span class="rating"><i data-lucide="star"></i>${place.rating.toFixed(1)}</span></div>
        <p class="card-description">${place.description}</p>
        <div class="card-bottom">
          <div><span class="price-label">STARTING FROM</span><span class="price">$${place.price.toLocaleString()} <small>/ person</small></span></div>
          <button class="card-book" data-book="${place.id}">View trip <i data-lucide="arrow-up-right"></i></button>
        </div>
      </div>`;
    const img = card.querySelector("img");
    img.addEventListener("error", () => imageFallback(img), {once:true});
    grid.appendChild(card);
  });

  if (window.lucide) lucide.createIcons();
}

filterTabs.addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  activeFilter = button.dataset.filter;
  filterTabs.querySelectorAll(".filter-tab").forEach(tab => tab.classList.toggle("active", tab === button));
  renderDestinations();
});

sortSelect.addEventListener("change", renderDestinations);
document.getElementById("resetFilters").addEventListener("click", () => {
  activeFilter = "all";
  searchTerm = "";
  document.getElementById("searchDestination").value = "";
  sortSelect.value = "featured";
  filterTabs.querySelectorAll(".filter-tab").forEach(tab => tab.classList.toggle("active", tab.dataset.filter === "all"));
  renderDestinations();
});

document.getElementById("searchForm").addEventListener("submit", event => {
  event.preventDefault();
  searchTerm = document.getElementById("searchDestination").value.trim();
  activeFilter = "all";
  filterTabs.querySelectorAll(".filter-tab").forEach(tab => tab.classList.toggle("active", tab.dataset.filter === "all"));
  renderDestinations();
  document.getElementById("destinations").scrollIntoView({behavior:"smooth"});
  if (!getVisibleDestinations().length) showToast("No matching destination. Try another search.");
});

grid.addEventListener("click", event => {
  const favoriteButton = event.target.closest("[data-favorite]");
  const bookButton = event.target.closest("[data-book]");

  if (favoriteButton) {
    const id = Number(favoriteButton.dataset.favorite);
    favorites = favorites.includes(id) ? favorites.filter(item => item !== id) : [...favorites, id];
    saveFavorites();
    renderDestinations();
    showToast(favorites.includes(id) ? "Added to your saved places." : "Removed from saved places.");
  }

  if (bookButton) openBooking(Number(bookButton.dataset.book));
});

document.getElementById("favoritesShortcut").addEventListener("click", () => {
  const saved = destinations.filter(place => favorites.includes(place.id));
  if (!saved.length) {
    showToast("You haven't saved any destinations yet.");
    return;
  }
  activeFilter = "all";
  searchTerm = "";
  document.getElementById("searchDestination").value = "";
  grid.innerHTML = "";
  noResults.classList.add("hidden");
  saved.forEach(place => {
    const originalFilter = activeFilter;
    // Render saved cards by temporarily filtering the dataset through the search field.
    const card = document.createElement("article");
    card.className = "destination-card";
    card.innerHTML = `
      <div class="card-image-wrap"><img class="card-image" src="${place.image}" alt="${place.name}" loading="lazy"><span class="card-tag">Saved place</span>
      <button class="favorite-btn saved" data-favorite="${place.id}" aria-label="Remove ${place.name} from favorites"><i data-lucide="heart"></i></button></div>
      <div class="card-content"><p class="card-location"><i data-lucide="map-pin"></i>${place.country} · ${place.days} days</p>
      <div class="card-title-row"><h3>${place.name}</h3><span class="rating"><i data-lucide="star"></i>${place.rating.toFixed(1)}</span></div>
      <p class="card-description">${place.description}</p><div class="card-bottom"><div><span class="price-label">STARTING FROM</span><span class="price">$${place.price.toLocaleString()} <small>/ person</small></span></div><button class="card-book" data-book="${place.id}">View trip <i data-lucide="arrow-up-right"></i></button></div></div>`;
    grid.appendChild(card);
  });
  document.getElementById("destinations").scrollIntoView({behavior:"smooth"});
  if (window.lucide) lucide.createIcons();
  showToast(`Showing ${saved.length} saved destination${saved.length === 1 ? "" : "s"}.`);
});

function openBooking(id) {
  const place = destinations.find(item => item.id === id);
  if (!place) return;
  document.getElementById("bookingDestinationId").value = place.id;
  document.getElementById("bookingTitle").textContent = `Let's go to ${place.name}.`;
  document.getElementById("bookingDescription").textContent = `${place.country} · ${place.days} days · $${place.price.toLocaleString()} per person`;
  document.getElementById("bookingPhoto").style.backgroundImage = `url("${place.image}")`;
  document.getElementById("bookingPeople").value = "2";
  document.getElementById("bookingDate").min = new Date().toISOString().split("T")[0];
  document.getElementById("bookingDate").value = "";
  updateBookingTotal();
  bookingModal.classList.add("open");
  bookingModal.setAttribute("aria-hidden","false");
  document.body.style.overflow = "hidden";
}

function closeBooking() {
  bookingModal.classList.remove("open");
  bookingModal.setAttribute("aria-hidden","true");
  document.body.style.overflow = "";
}

function updateBookingTotal() {
  const place = destinations.find(item => item.id === Number(document.getElementById("bookingDestinationId").value));
  if (!place) return;
  const people = Number(document.getElementById("bookingPeople").value);
  document.getElementById("bookingTotal").textContent = `$${(place.price * people).toLocaleString()}`;
}

document.getElementById("bookingPeople").addEventListener("change", updateBookingTotal);
document.getElementById("closeBooking").addEventListener("click", closeBooking);
bookingModal.addEventListener("click", event => { if (event.target === bookingModal) closeBooking(); });
document.addEventListener("keydown", event => { if (event.key === "Escape") closeBooking(); });

document.getElementById("bookingForm").addEventListener("submit", event => {
  event.preventDefault();
  const place = destinations.find(item => item.id === Number(document.getElementById("bookingDestinationId").value));
  const booking = {
    id: Date.now(),
    destination: place.name,
    country: place.country,
    name: document.getElementById("bookingName").value.trim(),
    email: document.getElementById("bookingEmail").value.trim(),
    date: document.getElementById("bookingDate").value,
    travelers: Number(document.getElementById("bookingPeople").value),
    total: place.price * Number(document.getElementById("bookingPeople").value)
  };

  if (!booking.date) {
    showToast("Please choose your travel date.");
    return;
  }
  const bookings = JSON.parse(localStorage.getItem("triporaBookings")) || [];
  bookings.push(booking);
  localStorage.setItem("triporaBookings", JSON.stringify(bookings));
  closeBooking();
  event.target.reset();
  showToast("Your demo booking has been saved on this device!");
});

document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const dark = document.body.classList.contains("dark");
  localStorage.setItem("triporaTheme", dark ? "dark" : "light");
  document.querySelector("#themeToggle i").setAttribute("data-lucide", dark ? "sun" : "moon");
  if (window.lucide) lucide.createIcons();
});

if (localStorage.getItem("triporaTheme") === "dark") {
  document.body.classList.add("dark");
  document.querySelector("#themeToggle i").setAttribute("data-lucide","sun");
}

document.getElementById("newsletterForm").addEventListener("submit", event => {
  event.preventDefault();
  const email = document.getElementById("newsletterEmail").value.trim();
  const subscribers = JSON.parse(localStorage.getItem("triporaSubscribers")) || [];
  if (!subscribers.includes(email)) subscribers.push(email);
  localStorage.setItem("triporaSubscribers", JSON.stringify(subscribers));
  document.getElementById("newsletterMessage").textContent = "You're on the list! Thanks for joining.";
  event.target.reset();
});

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("mainNav").classList.toggle("open");
});
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => document.getElementById("mainNav").classList.remove("open"));
});

const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 500);
});
backToTop.addEventListener("click", () => window.scrollTo({top:0,behavior:"smooth"}));

// Reveal sections when they enter the viewport.
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, {threshold:0.12});
document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

saveFavorites();
renderDestinations();
if (window.lucide) lucide.createIcons();
