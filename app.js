// Стартовые кадры из карточек мест в Яндекс Картах.
const places = [
  { slug: "arbat", name: "Алматинский Арбат", street: "Пешеходная улица Жибек Жолы",
    point: "76.942840,43.261839", pano: "1532723741_788520808_23_1710850057", angle: -148.4, tilt: 10,
    signature: "s7OooNA7pQhN0Zdcp4tvycqddIrfjWulIf9qVrs89Do=", color: "#b6caba" },
  { slug: "square", name: "Площадь Республики", street: "У монумента Независимости",
    point: "76.945395,43.238144", pano: "1532738983_788714175_23_1709890309", angle: 23.562272776719485, tilt: 1,
    signature: "K1F_41dTswMDUQtBAksVWE_lVbbKWlHtK6AlsGjvAYo=", color: "#a9c7ca" },
  { slug: "market", name: "Зелёный базар", street: "У торговых рядов",
    point: "76.955288,43.262699", pano: "1532797997_788513789_23_1710654366", angle: -6.6, tilt: 10,
    signature: "zRQurecQpurG7vyn0zKpEgViUFqLQAeQsmch8yx3R6M=", color: "#d2bd9d" },
  { slug: "opera", name: "Театр оперы и балета", street: "Улица Кабанбай батыра",
    point: "76.945696,43.249379", pano: "1532740778_788622499_23_1682693566", angle: 173.4, tilt: 10,
    signature: "EIecBzHaRMK2aQIJ3Iln7IDrqGYXGqyQJ476W2oBNY=", color: "#bdc4ae" },
  { slug: "palace", name: "Дворец Республики", street: "Площадь Абая",
    point: "76.960419,43.243184", pano: "1532828604_788673051_23_1711264355", angle: -80.6, tilt: 10,
    signature: "JCZm_M9dTCedKBPcfELhxV4U3hoyQKNGE51dS6bJM_A=", color: "#b6c4d5" },
  { slug: "stadium", name: "У Центрального стадиона", street: "Проспект Абая",
    point: "76.922143,43.241146", pano: "1532600279_788689681_23_1710831157", angle: -85.6, tilt: 10,
    signature: "jEROmk1WrTaYLO452vIdw8v5YZWktlNEFH6aX9VrvOw=", color: "#c6cab1" }
];

const get = id => document.getElementById(id);
let lastCard;

for (const place of places) {
  const card = document.createElement("button");
  card.className = "card";
  card.innerHTML = '<span class="photo"><img alt=""></span><span class="card-copy"><strong></strong><small></small></span>';
  card.style.setProperty("--paper", place.color);
  card.querySelector("strong").textContent = place.name;
  card.querySelector("small").textContent = place.street;
  const photo = card.querySelector("img");
  photo.onerror = () => photo.remove();
  photo.src = "https://static-pano.maps.yandex.ru/v1/?" + new URLSearchParams({
    api_key: "maps", azimuth: place.angle, panoid: place.pano, signature: place.signature,
    size: "500,240", tilt: place.tilt
  });
  card.onclick = () => { lastCard = card; location.hash = place.slug; };
  get("places").append(card);
}

function showLocation() {
  const place = places.find(item => item.slug === location.hash.slice(1));
  get("viewer").replaceChildren();
  get("catalog").hidden = Boolean(place);
  get("walk").hidden = !place;
  if (!place) {
    document.title = "EraStreetView — Алматы";
    lastCard?.focus();
    return;
  }
  const query = new URLSearchParams({
    ll: place.point, z: 17, l: "stv,sta", lang: "ru_RU",
    "panorama[id]": place.pano, "panorama[point]": place.point,
    "panorama[full]": true, "panorama[direction]": place.angle + ",0",
    "panorama[span]": "100,60"
  });
  const frame = document.createElement("iframe");
  frame.title = "Уличная панорама — " + place.name;
  frame.allowFullscreen = true;
  frame.src = "https://yandex.ru/map-widget/v1/?" + query;
  get("external").href = "https://yandex.kz/maps/162/almaty/?" + query;
  get("place-title").textContent = place.name;
  document.title = place.name + " — EraStreetView";
  get("viewer").append(frame);
  window.scrollTo(0, 0);
  get("place-title").focus({ preventScroll: true });
}

get("back").onclick = () => { location.hash = ""; };
window.addEventListener("hashchange", showLocation);
showLocation();
