const WEATHER_CODES = {
  0: { label: "Ciel dégagé", icon: "sun", theme: "clear" },
  1: { label: "Peu nuageux", icon: "partly", theme: "clear" },
  2: { label: "Partiellement nuageux", icon: "partly", theme: "cloudy" },
  3: { label: "Couvert", icon: "cloud", theme: "cloudy" },
  45: { label: "Brouillard", icon: "fog", theme: "cloudy" },
  48: { label: "Brouillard givrant", icon: "fog", theme: "cloudy" },
  51: { label: "Bruine légère", icon: "rain", theme: "rain" },
  53: { label: "Bruine modérée", icon: "rain", theme: "rain" },
  55: { label: "Bruine dense", icon: "rain", theme: "rain" },
  61: { label: "Pluie faible", icon: "rain", theme: "rain" },
  63: { label: "Pluie modérée", icon: "rain", theme: "rain" },
  65: { label: "Forte pluie", icon: "rain", theme: "rain" },
  66: { label: "Pluie verglaçante", icon: "snow", theme: "snow" },
  67: { label: "Forte pluie verglaçante", icon: "snow", theme: "snow" },
  71: { label: "Neige faible", icon: "snow", theme: "snow" },
  73: { label: "Neige modérée", icon: "snow", theme: "snow" },
  75: { label: "Forte neige", icon: "snow", theme: "snow" },
  77: { label: "Grains de neige", icon: "snow", theme: "snow" },
  80: { label: "Averses faibles", icon: "rain", theme: "rain" },
  81: { label: "Averses modérées", icon: "rain", theme: "rain" },
  82: { label: "Forte averse", icon: "rain", theme: "rain" },
  85: { label: "Averses de neige", icon: "snow", theme: "snow" },
  86: { label: "Fortes averses de neige", icon: "snow", theme: "snow" },
  95: { label: "Orage", icon: "storm", theme: "storm" },
  96: { label: "Orage et grêle", icon: "storm", theme: "storm" },
  99: { label: "Orage violent", icon: "storm", theme: "storm" }
};

function getIconSvg(type, isDay = 1) {
  const sun = `<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="14" fill="#FDE047"/><g stroke="#FDE047" stroke-width="4" stroke-linecap="round"><path d="M32 6v6M32 52v6M6 32h6M52 32h6M13.6 13.6l4.2 4.2M46.2 46.2l4.2 4.2M13.6 50.4l4.2-4.2M46.2 17.8l4.2-4.2"/></g></svg>`;
  const moon = `<svg viewBox="0 0 64 64" fill="none"><path d="M44 40a18 18 0 0 1-20-20c0-2 .3-4 .9-5.8A18 18 0 1 0 49.8 39c-1.8.6-3.8 1-5.8 1Z" fill="#E0E7FF"/></svg>`;
  const cloud = `<svg viewBox="0 0 64 64" fill="none"><path d="M20 46h26a11 11 0 0 0 1.4-21.9A15 15 0 0 0 18.5 22 12 12 0 0 0 20 46Z" fill="#F1F5F9"/></svg>`;
  const partly = isDay
    ? `<svg viewBox="0 0 64 64" fill="none"><circle cx="24" cy="24" r="10" fill="#FDE047"/><path d="M24 48h24a9.5 9.5 0 0 0 1.2-18.9A13 13 0 0 0 24.4 27 10.5 10.5 0 0 0 24 48Z" fill="#F8FAFC"/></svg>`
    : `<svg viewBox="0 0 64 64" fill="none"><path d="M28 24a10 10 0 0 1-10-10c0-1 .1-2 .4-3A11 11 0 1 0 32 23.6c-1.2.3-2.6.4-4 .4Z" fill="#C7D2FE"/><path d="M24 48h24a9.5 9.5 0 0 0 1.2-18.9A13 13 0 0 0 24.4 27 10.5 10.5 0 0 0 24 48Z" fill="#E2E8F0"/></svg>`;
  const rain = `<svg viewBox="0 0 64 64" fill="none"><path d="M18 38h28a10 10 0 0 0 1.2-19.9A14 14 0 0 0 19.8 16 11 11 0 0 0 18 38Z" fill="#CBD5E1"/><g stroke="#38BDF8" stroke-width="3.5" stroke-linecap="round"><path d="M22 44l-3 9M33 44l-3 9M44 44l-3 9"/></g></svg>`;
  const snow = `<svg viewBox="0 0 64 64" fill="none"><path d="M18 38h28a10 10 0 0 0 1.2-19.9A14 14 0 0 0 19.8 16 11 11 0 0 0 18 38Z" fill="#E2E8F0"/><g fill="#BAE6FD"><circle cx="22" cy="48" r="3"/><circle cx="33" cy="52" r="3"/><circle cx="44" cy="48" r="3"/></g></svg>`;
  const storm = `<svg viewBox="0 0 64 64" fill="none"><path d="M18 36h28a10 10 0 0 0 1.2-19.9A14 14 0 0 0 19.8 14 11 11 0 0 0 18 36Z" fill="#94A3B8"/><path d="M35 36 25 49h8l-4 11 13-15h-8l1-9Z" fill="#FACC15"/></svg>`;
  const fog = `<svg viewBox="0 0 64 64" fill="none"><path d="M18 34h28a9 9 0 0 0 1-17.9A13 13 0 0 0 21 14a10 10 0 0 0-3 20Z" fill="#CBD5E1"/><g stroke="#E2E8F0" stroke-width="3.5" stroke-linecap="round"><path d="M16 43h32M22 51h24"/></g></svg>`;

  if (type === "sun") return isDay ? sun : moon;
  if (type === "partly") return partly;
  if (type === "cloud") return cloud;
  if (type === "rain") return rain;
  if (type === "snow") return snow;
  if (type === "storm") return storm;
  if (type === "fog") return fog;
  return cloud;
}

const el = {
  cityInput: document.getElementById("city-input"),
  suggestions: document.getElementById("suggestions"),
  geoBtn: document.getElementById("geo-btn"),
  errorBanner: document.getElementById("error-banner"),
  cityName: document.getElementById("city-name"),
  cityMeta: document.getElementById("city-meta"),
  currentDate: document.getElementById("current-date"),
  currentIcon: document.getElementById("current-icon"),
  currentTemp: document.getElementById("current-temp"),
  currentDesc: document.getElementById("current-desc"),
  todayMax: document.getElementById("today-max"),
  todayMin: document.getElementById("today-min"),
  metricFeels: document.getElementById("metric-feels"),
  metricHumidity: document.getElementById("metric-humidity"),
  metricWind: document.getElementById("metric-wind"),
  metricPressure: document.getElementById("metric-pressure"),
  metricUv: document.getElementById("metric-uv"),
  metricVisibility: document.getElementById("metric-visibility"),
  dailyList: document.getElementById("daily-list"),
  hourlyScroll: document.getElementById("hourly-scroll"),
  chips: document.querySelectorAll(".chip")
};

function showError(msg) {
  el.errorBanner.textContent = msg;
  el.errorBanner.classList.remove("hidden");
}

function hideError() {
  el.errorBanner.classList.add("hidden");
}

function applyTheme(code, isDay) {
  const info = WEATHER_CODES[code] || { theme: "cloudy" };
  let cls = "theme-cloudy";
  if (info.theme === "clear") cls = isDay ? "theme-clear-day" : "theme-clear-night";
  else if (info.theme === "rain") cls = "theme-rain";
  else if (info.theme === "storm") cls = "theme-storm";
  else if (info.theme === "snow") cls = "theme-snow";
  document.body.className = cls;
}

async function fetchWeather(lat, lon, cityLabel, metaLabel = "France") {
  hideError();
  try {
    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
      `&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,pressure_msl,wind_speed_10m` +
      `&hourly=temperature_2m,weather_code,precipitation_probability,visibility,uv_index,is_day` +
      `&daily=weather_code,temperature_2m_max,temperature_2m_min` +
      `&timezone=Europe%2FParis`;

    const res = await fetch(url);
    if (!res.ok) throw new Error("Impossible de récupérer la météo.");
    const data = await res.json();

    renderWeather(data, cityLabel, metaLabel);
    setActiveChip(cityLabel);
  } catch (err) {
    showError("Erreur lors du chargement des données météo. Réessaie dans un instant.");
  }
}

function renderWeather(data, cityLabel, metaLabel) {
  const cur = data.current;
  const info = WEATHER_CODES[cur.weather_code] || { label: "Variable", icon: "cloud" };

  applyTheme(cur.weather_code, cur.is_day);

  const now = new Date();
  el.cityName.textContent = cityLabel;
  el.cityMeta.textContent = `${metaLabel} • Mis à jour à ${now.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}`;
  el.currentDate.textContent = now.toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long"
  });

  el.currentIcon.innerHTML = getIconSvg(info.icon, cur.is_day);
  el.currentTemp.textContent = Math.round(cur.temperature_2m);
  el.currentDesc.textContent = info.label;

  el.todayMax.textContent = `${Math.round(data.daily.temperature_2m_max[0])}°`;
  el.todayMin.textContent = `${Math.round(data.daily.temperature_2m_min[0])}°`;

  // Trouver l'index de l'heure courante pour UV et visibilité
  const currentHourKey = cur.time.slice(0, 13);
  let hourIdx = data.hourly.time.findIndex((t) => t.startsWith(currentHourKey));
  if (hourIdx === -1) hourIdx = 0;

  el.metricFeels.textContent = `${Math.round(cur.apparent_temperature)}°C`;
  el.metricHumidity.textContent = `${Math.round(cur.relative_humidity_2m)}%`;
  el.metricWind.textContent = `${Math.round(cur.wind_speed_10m)} km/h`;
  el.metricPressure.textContent = `${Math.round(cur.pressure_msl)} hPa`;
  el.metricUv.textContent = data.hourly.uv_index[hourIdx]?.toFixed(1) ?? "—";
  const visKm = data.hourly.visibility[hourIdx];
  el.metricVisibility.textContent = visKm ? `${Math.round(visKm / 1000)} km` : "—";

  // Prévisions 24h
  el.hourlyScroll.innerHTML = "";
  for (let i = hourIdx; i < Math.min(hourIdx + 24, data.hourly.time.length); i++) {
    const t = data.hourly.time[i];
    const hourStr = i === hourIdx ? "Maint." : `${t.slice(11, 13)}h`;
    const hInfo = WEATHER_CODES[data.hourly.weather_code[i]] || { icon: "cloud" };
    const rainProb = data.hourly.precipitation_probability[i] ?? 0;

    const item = document.createElement("div");
    item.className = "hourly-item";
    item.innerHTML = `
      <span class="hourly-time">${hourStr}</span>
      ${getIconSvg(hInfo.icon, data.hourly.is_day[i])}
      <span class="hourly-temp">${Math.round(data.hourly.temperature_2m[i])}°</span>
      <span class="hourly-rain">${rainProb > 0 ? `💧 ${rainProb}%` : ""}</span>
    `;
    el.hourlyScroll.appendChild(item);
  }

  // Prévisions 7 jours
  const globalMin = Math.min(...data.daily.temperature_2m_min);
  const globalMax = Math.max(...data.daily.temperature_2m_max);
  const range = Math.max(1, globalMax - globalMin);

  el.dailyList.innerHTML = "";
  data.daily.time.forEach((dateStr, idx) => {
    const d = new Date(dateStr + "T12:00:00");
    const dayName = idx === 0 ? "Aujourd'hui" : d.toLocaleDateString("fr-FR", { weekday: "short" });
    const dInfo = WEATHER_CODES[data.daily.weather_code[idx]] || { icon: "cloud" };
    const min = Math.round(data.daily.temperature_2m_min[idx]);
    const max = Math.round(data.daily.temperature_2m_max[idx]);

    const leftPct = ((min - globalMin) / range) * 100;
    const widthPct = Math.max(10, ((max - min) / range) * 100);

    const row = document.createElement("div");
    row.className = "daily-row";
    row.innerHTML = `
      <span class="daily-day">${dayName}</span>
      <span class="daily-icon">${getIconSvg(dInfo.icon, 1)}</span>
      <span class="daily-min">${min}°</span>
      <div class="temp-bar">
        <div class="temp-bar-fill" style="left:${leftPct}%;width:${widthPct}%"></div>
      </div>
      <span class="daily-max">${max}°</span>
    `;
    el.dailyList.appendChild(row);
  });
}

function setActiveChip(cityLabel) {
  el.chips.forEach((c) => {
    c.classList.toggle("active", c.dataset.city.toLowerCase() === cityLabel.toLowerCase());
  });
}

// Autocomplétion des communes françaises
let searchTimer;
el.cityInput.addEventListener("input", () => {
  clearTimeout(searchTimer);
  const q = el.cityInput.value.trim();
  if (q.length < 2) {
    el.suggestions.classList.add("hidden");
    return;
  }
  searchTimer = setTimeout(async () => {
    try {
      const res = await fetch(
        `https://api-adresse.data.gouv.fr/search/?q=${encodeURIComponent(q)}&type=municipality&limit=6`
      );
      const data = await res.json();
      el.suggestions.innerHTML = "";
      if (!data.features || data.features.length === 0) {
        el.suggestions.classList.add("hidden");
        return;
      }
      data.features.forEach((f) => {
        const [lon, lat] = f.geometry.coordinates;
        const name = f.properties.city || f.properties.name;
        const context = f.properties.context || f.properties.postcode || "France";
        const li = document.createElement("li");
        li.innerHTML = `<strong>${name}</strong><span class="s-context">${context}</span>`;
        li.addEventListener("click", () => {
          el.cityInput.value = name;
          el.suggestions.classList.add("hidden");
          fetchWeather(lat, lon, name, context);
        });
        el.suggestions.appendChild(li);
      });
      el.suggestions.classList.remove("hidden");
    } catch {
      el.suggestions.classList.add("hidden");
    }
  }, 220);
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".search-wrapper")) {
    el.suggestions.classList.add("hidden");
  }
});

// Clic sur les villes rapides
el.chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    el.cityInput.value = "";
    fetchWeather(chip.dataset.lat, chip.dataset.lon, chip.dataset.city, chip.dataset.meta);
  });
});

// Géolocalisation
el.geoBtn.addEventListener("click", () => {
  if (!navigator.geolocation) {
    showError("La géolocalisation n'est pas supportée par ton navigateur.");
    return;
  }
  navigator.geolocation.getCurrentPosition(
    async ({ coords }) => {
      try {
        const res = await fetch(
          `https://api-adresse.data.gouv.fr/reverse/?lon=${coords.longitude}&lat=${coords.latitude}&type=municipality`
        );
        const data = await res.json();
        const feat = data.features?.[0];
        const city = feat?.properties?.city || "Ma position";
        const ctx = feat?.properties?.context || "Position actuelle";
        fetchWeather(coords.latitude, coords.longitude, city, ctx);
      } catch {
        fetchWeather(coords.latitude, coords.longitude, "Ma position", "Position actuelle");
      }
    },
    () => showError("Accès à la position refusé. Utilise la barre de recherche.")
  );
});

// Chargement initial (Paris)
fetchWeather(48.8566, 2.3522, "Paris", "Île-de-France");
