const NOVEDADES = [
    {
        id: 1,
        nombre: "Bikini Tropical",
        precio: 39.99,
        colores: ["#9bb7d4", "#111111"],
        galeria: ["imagenes/imagen1.jpg", "imagenes/imagen2.jpg", "imagenes/imagen3.jpg", "imagenes/imagen4.jpg"],
        descripcion: "Edición de nueva temporada confeccionada en lycra colombiana.\nSecado rápido y protección UV.\nHecho en Ecuador."
    },
    {
        id: 2,
        nombre: "Bikini Ocean",
        precio: 42.99,
        colores: ["#e86f9c", "#f5f5dc"],
        galeria: ["imagenes/imagen2.jpg", "imagenes/imagen3.jpg", "imagenes/imagen4.jpg", "imagenes/imagen5.jpg"],
        descripcion: "Corte favorecedor con tiras ajustables.\nTela suave de alta durabilidad.\nHecho en Ecuador."
    },
    {
        id: 3,
        nombre: "Bikini Sunset",
        precio: 44.99,
        colores: ["#d9534f", "#f4a261"],
        galeria: ["imagenes/imagen3.jpg", "imagenes/imagen4.jpg", "imagenes/imagen5.jpg", "imagenes/imagen1.jpg"],
        descripcion: "Edición limitada de verano.\nForro interno completo.\nHecho en Ecuador."
    },
    {
        id: 4,
        nombre: "Bikini Coral",
        precio: 36.99,
        colores: ["#f5f5dc", "#d48aa3"],
        galeria: ["imagenes/imagen4.jpg", "imagenes/imagen5.jpg", "imagenes/imagen1.jpg"],
        descripcion: "Estilo minimalista y cómodo para playa o piscina.\nHecho en Ecuador."
    }
    // Aquí puedes agregar del id: 5 al id: 15 con sus fotos reales
];

document.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get("id"), 10) || NOVEDADES[0].id;
    const indexActual = NOVEDADES.findIndex(p => p.id === id);
    const idx = indexActual >= 0 ? indexActual : 0;
    const prod = NOVEDADES[idx];

    // Enlaces Anterior | Siguiente
    const prevItem = NOVEDADES[(idx - 1 + NOVEDADES.length) % NOVEDADES.length];
    const nextItem = NOVEDADES[(idx + 1) % NOVEDADES.length];
    document.getElementById("prevProd").href = `novedades.html?id=${prevItem.id}`;
    document.getElementById("nextProd").href = `novedades.html?id=${nextItem.id}`;

    // Datos del producto y breadcrumb
    document.title = `${prod.nombre} | Mikayla Bikinis`;
    document.getElementById("bcTitle").textContent = prod.nombre;
    document.getElementById("prodTitle").textContent = prod.nombre;
    document.getElementById("prodPrice").textContent = `US$ ${prod.precio.toFixed(2)}`;
    document.getElementById("prodDescText").textContent = prod.descripcion;

    let imgIdx = 0;
    const mainImg = document.getElementById("mainImg");
    const thumbsBox = document.getElementById("thumbsBox");
    const lightbox = document.getElementById("prodLightbox");
    const lbImg = document.getElementById("lbImg");
    const lbDots = document.getElementById("lbDots");

    function mostrarFoto(iFoto) {
        imgIdx = (iFoto + prod.galeria.length) % prod.galeria.length;
        mainImg.src = prod.galeria[imgIdx];
        lbImg.src = prod.galeria[imgIdx];

        thumbsBox.querySelectorAll("img").forEach((img, i) => {
            img.classList.toggle("active", i === imgIdx);
        });
        lbDots.querySelectorAll("span").forEach((dot, i) => {
            dot.classList.toggle("active", i === imgIdx);
        });
    }

    thumbsBox.innerHTML = prod.galeria.map((src, i) =>
        `<img src="${src}" data-index="${i}" alt="${prod.nombre}">`
    ).join("");

    lbDots.innerHTML = prod.galeria.map((_, i) =>
        `<span data-index="${i}"></span>`
    ).join("");

    mostrarFoto(0);

    thumbsBox.addEventListener("click", (e) => {
        if (e.target.tagName !== "IMG") return;
        mostrarFoto(parseInt(e.target.dataset.index, 10));
    });

    // Colores
    const colorBox = document.getElementById("colorCircles");
    colorBox.innerHTML = prod.colores.map((c, i) =>
        `<span class="color-dot ${i === 0 ? "active" : ""}" style="background:${c}"></span>`
    ).join("");

    colorBox.addEventListener("click", (e) => {
        if (!e.target.classList.contains("color-dot")) return;
        colorBox.querySelectorAll(".color-dot").forEach(d => d.classList.remove("active"));
        e.target.classList.add("active");
    });

    // Cantidad
    const qtyInput = document.getElementById("qtyInput");
    document.getElementById("qtyMinus").addEventListener("click", () => {
        if (parseInt(qtyInput.value, 10) > 1) qtyInput.value--;
    });
    document.getElementById("qtyPlus").addEventListener("click", () => {
        qtyInput.value++;
    });

    // Lightbox
    document.getElementById("openLightbox").addEventListener("click", () => {
        lightbox.classList.add("open");
    });
    document.getElementById("lbClose").addEventListener("click", () => {
        lightbox.classList.remove("open");
    });
    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) lightbox.classList.remove("open");
    });
    document.getElementById("lbPrev").addEventListener("click", () => {
        mostrarFoto(imgIdx - 1);
    });
    document.getElementById("lbNext").addEventListener("click", () => {
        mostrarFoto(imgIdx + 1);
    });
    lbDots.addEventListener("click", (e) => {
        if (e.target.tagName !== "SPAN") return;
        mostrarFoto(parseInt(e.target.dataset.index, 10));
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") lightbox.classList.remove("open");
    });
});
