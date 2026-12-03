// ТРИВОГА MAP UA — стартова демонстраційна версія.
// Тут навмисно немає відображення цілей, координат або маршрутів повітряних атак.

const regions = [
  "Вінницька","Волинська","Дніпропетровська","Донецька","Житомирська",
  "Закарпатська","Запорізька","Івано-Франківська","Київська","Кіровоградська",
  "Луганська","Львівська","Миколаївська","Одеська","Полтавська","Рівненська",
  "Сумська","Тернопільська","Харківська","Херсонська","Хмельницька",
  "Черкаська","Чернівецька","Чернігівська","м. Київ"
];

const map = L.map("map", {scrollWheelZoom:false}).setView([48.8, 31.2], 5.8);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 12,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

// Нейтральна позначка центру країни, не позначка небезпеки.
L.circleMarker([48.8, 31.2], {
  radius: 5, color: "#8db9f4", fillColor: "#8db9f4", fillOpacity: .8, weight: 1
}).addTo(map).bindTooltip("Україна · демонстраційна карта");

const list = document.getElementById("region-list");
const count = document.getElementById("region-count");
function renderRegions(filter="") {
  const found = regions.filter(name => name.toLowerCase().includes(filter.toLowerCase()));
  count.textContent = `${found.length}/${regions.length}`;
  list.innerHTML = found.map(name => `
    <div class="region">
      <span>${name}</span>
      <span class="state demo"><i class="dot"></i>НЕМАЄ ДАНИХ</span>
    </div>`).join("");
}
renderRegions();
document.getElementById("region-search").addEventListener("input", e => renderRegions(e.target.value));

function updateClock() {
  document.getElementById("clock").textContent = new Intl.DateTimeFormat("uk-UA", {
    hour:"2-digit", minute:"2-digit", second:"2-digit", hour12:false
  }).format(new Date());
}
updateClock();
setInterval(updateClock, 1000);

// Підключення реального джерела потребує окремого серверного проксі,
// перевірки умов API та безпечного зберігання ключа. Не вставляйте секретний токен у цей файл.
