/**
 * ============================================================================
 * CATÁLOGO DE PRODUCTOS — MAEVA
 * ============================================================================
 * Editá precios, stock (`disponible: true / false`), talles, colores o fotos
 * directamente desde este archivo.
 *
 * Para agregar fotos reales:
 *   1. Guardá las imágenes en una carpeta (por ejemplo: img/blazer-sofia.jpg).
 *   2. Escribí esa ruta en la propiedad `imagen` del producto.
 *   3. Si `imagen` está vacío (""), el catálogo muestra una placa editorial limpia.
 *
 * Categorías oficiales admitidas:
 *   - "Urbano / Casual"
 *   - "Noche / Vestidos"
 *   - "Línea Deportiva"
 *   - "Ropa Interior"
 *   - "Jeans"
 *   - "Accesorios"
 * ============================================================================
 */

window.MAEVA_PRODUCTOS = [
    // --- URBANO / CASUAL ---
    {
        id: "blazer-lino-sofia",
        nombre: "Blazer Sastrero Lino \"Sofía\"",
        categoria: "Urbano / Casual",
        precio: 48900,
        descripcion: "Corte relajado con solapa clásica y forrería liviana. Ideal para el día y la oficina.",
        talles: ["S", "M", "L", "XL"],
        colores: [
            { nombre: "Crema", hex: "#F3E9DC" },
            { nombre: "Negro", hex: "#231F20" },
            { nombre: "Oliva", hex: "#4A4D16" }
        ],
        disponible: true,
        destacado: "Nuevo ingreso",
        imagen: ""
    },
    {
        id: "camisa-poplin-clara",
        nombre: "Camisa Oversize Poplin \"Clara\"",
        categoria: "Urbano / Casual",
        precio: 34500,
        descripcion: "Algodón poplin suave con caída amplia y botones nacarados al tono.",
        talles: ["S", "M", "L"],
        colores: [
            { nombre: "Blanco", hex: "#FAF8F5" },
            { nombre: "Terracota", hex: "#C27B66" },
            { nombre: "Celeste", hex: "#B9CEDE" }
        ],
        disponible: true,
        destacado: "",
        imagen: ""
    },

    // --- NOCHE / VESTIDOS ---
    {
        id: "vestido-midi-valentina",
        nombre: "Vestido Midi Satén \"Valentina\"",
        categoria: "Noche / Vestidos",
        precio: 56000,
        descripcion: "Satén elastizado con caída fluida, escote drapeado y breteles regulables.",
        talles: ["S", "M", "L"],
        colores: [
            { nombre: "Borgoña", hex: "#5E0B22" },
            { nombre: "Negro", hex: "#1F1B1D" },
            { nombre: "Champagne", hex: "#DFCBB5" }
        ],
        disponible: true,
        destacado: "Favorito",
        imagen: ""
    },
    {
        id: "top-lencero-mia",
        nombre: "Top Lencero Encaje \"Mía\"",
        categoria: "Noche / Vestidos",
        precio: 26800,
        descripcion: "Detalle de puntilla delicada en escote y espalda. Súper versátil para salir.",
        talles: ["S", "M", "L"],
        colores: [
            { nombre: "Borgoña", hex: "#5E0B22" },
            { nombre: "Crema", hex: "#F7F1E8" },
            { nombre: "Negro", hex: "#231F20" }
        ],
        disponible: false,
        destacado: "",
        imagen: ""
    },

    // --- LÍNEA DEPORTIVA ---
    {
        id: "calza-seamless-alma",
        nombre: "Calza Seamless Tiro Alto \"Alma\"",
        categoria: "Línea Deportiva",
        precio: 31900,
        descripcion: "Cintura ancha modeladora sin costuras, tela opaca de excelente sujeción.",
        talles: ["S", "M", "L", "XL"],
        colores: [
            { nombre: "Oliva", hex: "#4A4D16" },
            { nombre: "Borgoña", hex: "#5E0B22" },
            { nombre: "Negro", hex: "#222222" }
        ],
        disponible: true,
        destacado: "Nuevo ingreso",
        imagen: ""
    },
    {
        id: "top-deportivo-brisa",
        nombre: "Top Deportivo Espalda Cruzada \"Brisa\"",
        categoria: "Línea Deportiva",
        precio: 22500,
        descripcion: "Tazas desmontables y tejido respirable para entrenar cómoda todos los días.",
        talles: ["S", "M", "L"],
        colores: [
            { nombre: "Oliva", hex: "#4A4D16" },
            { nombre: "Negro", hex: "#222222" },
            { nombre: "Crema", hex: "#EFE6D8" }
        ],
        disponible: true,
        destacado: "",
        imagen: ""
    },

    // --- ROPA INTERIOR ---
    {
        id: "conjunto-puntilla-seda",
        nombre: "Conjunto Puntilla Soft \"Seda\"",
        categoria: "Ropa Interior",
        precio: 24900,
        descripcion: "Bralette sin aro de encaje suave con breteles regulables y less tiro medio.",
        talles: ["85", "90", "95", "100"],
        colores: [
            { nombre: "Borgoña", hex: "#5E0B22" },
            { nombre: "Negro", hex: "#1F1B1D" },
            { nombre: "Marfil", hex: "#F6EFE4" }
        ],
        disponible: true,
        destacado: "Favorito",
        imagen: ""
    },
    {
        id: "body-encaje-delfina",
        nombre: "Body Encaje & Microtul \"Delfina\"",
        categoria: "Ropa Interior",
        precio: 29400,
        descripcion: "Microtul elastizado con acceso inferior y broches regulables. Calce perfecto.",
        talles: ["S", "M", "L"],
        colores: [
            { nombre: "Negro", hex: "#1F1B1D" },
            { nombre: "Borgoña", hex: "#5E0B22" }
        ],
        disponible: true,
        destacado: "",
        imagen: ""
    },

    // --- JEANS ---
    {
        id: "jean-wide-leg-roma",
        nombre: "Jean Wide Leg Tiro Alto \"Roma\"",
        categoria: "Jeans",
        precio: 52000,
        descripcion: "Denim rígido premium de calce impecable, pierna ancha y largo al tobillo.",
        talles: ["36", "38", "40", "42", "44"],
        colores: [
            { nombre: "Azul Clásico", hex: "#3E5673" },
            { nombre: "Celeste Vintage", hex: "#8DA6BF" }
        ],
        disponible: true,
        destacado: "Más pedido",
        imagen: ""
    },
    {
        id: "jean-mom-lola",
        nombre: "Jean Mom Rígido \"Lola\"",
        categoria: "Jeans",
        precio: 49500,
        descripcion: "Clásico tiro alto con lavado gastado y estructura firme que no cede.",
        talles: ["36", "38", "40", "42"],
        colores: [
            { nombre: "Negro Gastado", hex: "#383637" },
            { nombre: "Azul Medio", hex: "#546E8A" }
        ],
        disponible: false,
        destacado: "",
        imagen: ""
    },

    // --- ACCESORIOS ---
    {
        id: "cartera-tote-olivia",
        nombre: "Cartera Tote Efecto Cuero \"Olivia\"",
        categoria: "Accesorios",
        precio: 38500,
        descripcion: "Amplia, liviana y con bolsillo interno con cierre. Entra agenda, neceser y más.",
        talles: ["Único"],
        colores: [
            { nombre: "Borgoña", hex: "#5E0B22" },
            { nombre: "Suela", hex: "#9E6240" },
            { nombre: "Negro", hex: "#231F20" }
        ],
        disponible: true,
        destacado: "Nuevo ingreso",
        imagen: ""
    },
    {
        id: "panuelo-seda-mariposa",
        nombre: "Pañuelo Seda Estampado \"Mariposa\"",
        categoria: "Accesorios",
        precio: 14900,
        descripcion: "Tacto sedoso 70x70 cm para usar en el cuello, cabello o atado en la cartera.",
        talles: ["Único"],
        colores: [
            { nombre: "Crema / Borgoña", hex: "#5E0B22" },
            { nombre: "Oliva / Champagne", hex: "#4A4D16" }
        ],
        disponible: true,
        destacado: "",
        imagen: ""
    }
];
