// ---------- ICON MAP ----------
const ICONS = {
  "sun": `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="5" fill="#FFB454"/><g stroke="#FFB454" stroke-width="1.6" stroke-linecap="round"><line x1="12" y1="1.5" x2="12" y2="4"/><line x1="12" y1="20" x2="12" y2="22.5"/><line x1="1.5" y1="12" x2="4" y2="12"/><line x1="20" y1="12" x2="22.5" y2="12"/><line x1="4.2" y1="4.2" x2="6" y2="6"/><line x1="18" y1="18" x2="19.8" y2="19.8"/><line x1="19.8" y1="4.2" x2="18" y2="6"/><line x1="6" y1="18" x2="4.2" y2="19.8"/></g></svg>`,
  "sun-cloud": `<svg viewBox="0 0 24 24" fill="none"><circle cx="9" cy="9" r="4" fill="#FFB454"/><path d="M6 20a4.5 4.5 0 0 1-.4-8.98A5.5 5.5 0 0 1 16.2 9.6 4 4 0 0 1 15.5 20H6z" fill="#CFE0F5"/></svg>`,
  "cloud": `<svg viewBox="0 0 24 24" fill="none"><path d="M7 19a5 5 0 0 1-.5-9.98A6 6 0 0 1 18 10.2 4.5 4.5 0 0 1 17 19H7z" fill="#CFE0F5"/></svg>`,
  "fog": `<svg viewBox="0 0 24 24" fill="none"><g stroke="#CFE0F5" stroke-width="1.8" stroke-linecap="round"><line x1="3" y1="8" x2="21" y2="8"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="16" x2="21" y2="16"/></g></svg>`,
  "drizzle": `<svg viewBox="0 0 24 24" fill="none"><path d="M7 14a5 5 0 0 1-.4-9.98A6 6 0 0 1 18 5.2 4.5 4.5 0 0 1 17 14H7z" fill="#CFE0F5"/><g stroke="#6FE7DD" stroke-width="1.6" stroke-linecap="round"><line x1="8" y1="17" x2="7" y2="20"/><line x1="12" y1="17" x2="11" y2="20"/><line x1="16" y1="17" x2="15" y2="20"/></g></svg>`,
  "rain": `<svg viewBox="0 0 24 24" fill="none"><path d="M7 13a5 5 0 0 1-.4-9.98A6 6 0 0 1 18 4.2 4.5 4.5 0 0 1 17 13H7z" fill="#B9CDEB"/><g stroke="#6FE7DD" stroke-width="1.8" stroke-linecap="round"><line x1="7" y1="16" x2="5.5" y2="21"/><line x1="12" y1="16" x2="10.5" y2="21"/><line x1="17" y1="16" x2="15.5" y2="21"/></g></svg>`,
  "snow": `<svg viewBox="0 0 24 24" fill="none"><path d="M7 12a5 5 0 0 1-.4-9.98A6 6 0 0 1 18 3.2 4.5 4.5 0 0 1 17 12H7z" fill="#B9CDEB"/><g stroke="#F4F7FB" stroke-width="1.6" stroke-linecap="round"><line x1="8" y1="16" x2="8" y2="21"/><line x1="12" y1="16" x2="12" y2="21"/><line x1="16" y1="16" x2="16" y2="21"/></g></svg>`,
  "storm": `<svg viewBox="0 0 24 24" fill="none"><path d="M7 12a5 5 0 0 1-.4-9.98A6 6 0 0 1 18 3.2 4.5 4.5 0 0 1 17 12H7z" fill="#9AAEC9"/><polygon points="13,14 9,19 12,19 10,23 16,16 13,16" fill="#FFB454"/></svg>`
};
const iconSvg = (key) => ICONS[key] || ICONS["cloud"];

// ---------- SKY THEME ----------
function applySkyTheme(icon) {
  const root = document.documentElement;
  const sun = document.getElementById("skySun");
  const clouds = document.getElementById("skyClouds");
  const rain = document.getElementById("skyRain");

  const themes = {
    "sun":       { s1: "#122036", s2: "#2A4066", s3: "#4E6B9C", sun: 1,   cloud: 0,   rain: 0 },
    "sun-cloud": { s1: "#101B30", s2: "#233152", s3: "#3E4F78", sun: .6,  cloud: .5,  rain: 0 },
    "cloud":     { s1: "#0E1524", s2: "#1D2740", s3: "#333F5E", sun: .15, cloud: .85, rain: 0 },
    "fog":       { s1: "#12161f", s2: "#232838", s3: "#3a4051", sun: .05, cloud: .6,  rain: 0 },
    "drizzle":   { s1: "#0B111E", s2: "#182238", s3: "#2A3A54", sun: .1,  cloud: .7,  rain: .5 },
    "rain":      { s1: "#080D18", s2: "#131C30", s3: "#22304A", sun: 0,   cloud: .8,  rain: 1 },
    "snow":      { s1: "#141B29", s2: "#26324a", s3: "#455368", sun: .2,  cloud: .6,  rain: 0 },
    "storm":     { s1: "#05070D", s2: "#10151F", s3: "#1D2536", sun: 0,   cloud: .9,  rain: 1 },
  };

  const t = themes[icon] || themes["cloud"];
  root.style.setProperty("--sky-1", t.s1);
  root.style.setProperty("--sky-2", t.s2);
  root.style.setProperty("--sky-3", t.s3);
  sun.style.opacity = t.sun;
  clouds.style.opacity = t.cloud;
  rain.style.opacity = t.rain;
}

// ---------- FORMAT ----------
const fmtHour = (iso) => {
  const d = new Date(iso);
  return d.getHours().toString().padStart(2, "0") + "h";
};

const fmtDay = (iso, idx) => {
  if (idx === 0) return "Hôm nay";
  const d = new Date(iso + "T00:00:00");
  const names = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
  return names[d.getDay()];
};

const fmtDate = (iso) => {
  const d = new Date(iso + "T00:00:00");
  return d.getDate() + "/" + (d.getMonth() + 1);
};

// ---------- STATE HELPERS ----------
const heroPlace = document.getElementById("heroPlace");
const heroDesc = document.getElementById("heroDesc");

function setErrorMessage(msg) {
  heroPlace.innerHTML = `<span class="error-tag">${msg}</span>`;
  heroDesc.textContent = "Hãy thử đổi địa điểm khác.";
}

function setLoadingMessage(msg) {
  heroPlace.innerHTML = `<span class="loading-tag">${msg}</span>`;
  heroDesc.textContent = "Đang lấy dữ liệu…";
}

// ---------- RENDER ----------
function renderWeather(data) {
  const c = data.current;
  document.getElementById("heroPlace").textContent = data.place || "Vị trí đã chọn";
  document.getElementById("heroIcon").innerHTML = iconSvg(c.icon);
  document.getElementById("heroTemp").textContent = Math.round(c.temperature) + "°";
  document.getElementById("heroDesc").textContent = c.description || "Đã cập nhật";
  document.getElementById("statFeels").textContent = Math.round(c.feels_like) + "°";
  document.getElementById("statHumidity").textContent = Math.round(c.humidity) + "%";
  document.getElementById("statWind").textContent = Math.round(c.wind_speed) + " km/h";
  document.getElementById("statPressure").textContent = Math.round(c.pressure) + " hPa";

  applySkyTheme(c.icon);

  const hourlyEl = document.getElementById("hourlyStrip");
  const html = data.hourly.map((h, i) => {
    return `<div class="hour-card" style="animation-delay:${i * 20}ms">
      <div class="hour-card__time">${fmtHour(h.time)}</div>
      <div class="hour-card__icon">${iconSvg(h.icon)}</div>
      <div class="hour-card__temp">${Math.round(h.temperature)}°</div>
      <div class="hour-card__pop">${h.pop != null ? h.pop + "%" : ""}</div>
    </div>`;
  }).join("");
  hourlyEl.innerHTML = html;

  const dailyEl = document.getElementById("dailyList");
  const dayHtml = data.daily.map((d, i) => {
    return `<div class="day-row" style="animation-delay:${i * 30}ms">
      <div class="day-row__name">${fmtDay(d.date, i)}<small>${fmtDate(d.date)}</small></div>
      <div class="day-row__icon">${iconSvg(d.icon)}</div>
      <div class="day-row__desc">${d.description}</div>
      <div class="day-row__range"><span class="max">${Math.round(d.temp_max)}°</span><span class="min">${Math.round(d.temp_min)}°</span></div>
    </div>`;
  }).join("");
  dailyEl.innerHTML = dayHtml;
}

// ---------- API CALL ----------
async function loadWeather(lat, lon, name) {
  const skeleton = document.getElementById("skeleton");
  setLoadingMessage("Đang tải thời tiết");

  try {
    const res = await fetch(`/api/weather?lat=${lat}&lon=${lon}&name=${encodeURIComponent(name)}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    renderWeather(data);
    document.body.classList.add("is-ready");
    document.body.classList.remove("is-loading");
  } catch (err) {
    console.error(err);
    setErrorMessage("Không tải được dữ liệu");
    document.body.classList.add("is-ready");
    document.body.classList.remove("is-loading");
  }
}

// ---------- SEARCH ----------
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");
let debounceTimer = null;

searchInput.addEventListener("input", () => {
  clearTimeout(debounceTimer);
  const q = searchInput.value.trim();
  if (q.length < 2) {
    searchResults.classList.remove("show");
    return;
  }
  debounceTimer = setTimeout(async () => {
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`);
      const places = await res.json();
      if (places.length === 0) {
        searchResults.innerHTML = `<div class="result-item">Không tìm thấy địa điểm</div>`;
        searchResults.classList.add("show");
        return;
      }
      searchResults.innerHTML = places.map(p => {
        const label = p.name + (p.admin1 ? `, ${p.admin1}` : "") + (p.country ? `, ${p.country}` : "");
        return `<div class="result-item" role="option" data-lat="${p.latitude}" data-lon="${p.longitude}" data-name="${label}">${label}</div>`;
      }).join("");
      searchResults.classList.add("show");
    } catch (err) {
      setErrorMessage("Lỗi khi tìm địa điểm");
    }
  }, 300);
});

searchResults.addEventListener("click", (e) => {
  const item = e.target.closest(".result-item");
  if (!item || item.textContent.trim() === "Không tìm thấy địa điểm") return;
  const { lat, lon, name } = item.dataset;
  searchInput.value = name;
  searchResults.classList.remove("show");
  loadWeather(lat, lon, name);
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".searchbox")) searchResults.classList.remove("show");
});

// ---------- INIT ----------
window.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("is-loading");

  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => loadWeather(pos.coords.latitude, pos.coords.longitude, "Vị trí của bạn"),
      () => loadWeather(16.0544, 108.2022, "Đà Nẵng, Việt Nam"),
      { timeout: 8000 }
    );
  } else {
    loadWeather(16.0544, 108.2022, "Đà Nẵng, Việt Nam");
  }
});
