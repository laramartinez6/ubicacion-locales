const locales = [
    { nombre: "Pandora", lat: -34.6037, lon: -58.3816 },
    { nombre: "Lily Bookstore", lat: -34.6035, lon: -58.3820 },
    { nombre: "Manu Comics", lat: -34.6032, lon: -58.3814 },
    { nombre: "Power Red Helmet Store", lat: -34.6039, lon: -58.3808 },
    { nombre: "Musitte", lat: -34.6041, lon: -58.3811 }
];

const map = L.map('map').setView([-34.6037, -58.3816], 17);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19
}).addTo(map);

let marcadores = {};

locales.forEach(local => {
    const marker = L.marker([local.lat, local.lon]).addTo(map);
    marker.bindPopup(local.nombre);
    marcadores[local.nombre] = marker;
});

const listaUl = document.getElementById("listaLocales");

locales.forEach(local => {
    const li = document.createElement("li");
    li.textContent = local.nombre;
    li.dataset.nombre = local.nombre;
    listaUl.appendChild(li);
});

const lista = document.querySelectorAll("#listaLocales li");
const buscador = document.getElementById("buscadorLocales");

buscador.addEventListener("input", () => {
    const texto = buscador.value.toLowerCase();

    lista.forEach(li => {
        const nombre = li.dataset.nombre.toLowerCase();
        li.style.display = nombre.includes(texto) ? "block" : "none";
    });
});

lista.forEach(li => {
    li.addEventListener("click", () => {
        lista.forEach(el => el.classList.remove("local-activo"));
        li.classList.add("local-activo");

        const marker = marcadores[li.dataset.nombre];
        map.setView(marker.getLatLng(), 19);
        marker.openPopup();
    });
});

buscador.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        const texto = buscador.value.toLowerCase();

        const encontrado = Array.from(lista).find(li =>
            li.dataset.nombre.toLowerCase().includes(texto)
        );

        if (encontrado) encontrado.click();
    }
});
