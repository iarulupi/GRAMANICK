// ==================== NORMALIZACIÓN ====================

function quitarTildes(texto) {
    return (texto || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

function limpiarBordes(texto) {
    return (texto || "")
        .replace(/^[¿¡!?.;,:"()']+|[¿¡!?.;,:"()']+$/g, "")
        .trim();
}

// Exacto: conserva tildes
function normalizarTextoExacto(texto) {
    return limpiarBordes((texto || "").toLowerCase())
        .replace(/\s+/g, " ");
}

// Solo para buscar claves del aliasNormalizacion
function normalizarTextoAlias(texto) {
    return quitarTildes(
        limpiarBordes((texto || "").toLowerCase())
    ).replace(/\s+/g, " ");
}

function aplicarAlias(texto) {
    const t = normalizarTextoAlias(texto);
    return aliasNormalizacion[t] || null;
}

function normalizarDiccionarioExacto(diccionario) {
    const salida = {};

    for (const clave in diccionario) {
        salida[normalizarTextoExacto(clave)] = diccionario[clave];
    }

    return salida;
}

function normalizarListaExacta(lista) {
    return lista.map(item => normalizarTextoExacto(item));
}


// ==================== ÍNDICES EXACTOS ====================

const pictogramasExactos =
    normalizarDiccionarioExacto(pictogramas);

// EXPERIMENTAL AUTO-VERBOS:
// Unificamos las formas generadas automaticamente con el indice verbal
// que ya consulta todo GramaNick. Las entradas manuales quedan al final
// y por lo tanto tienen prioridad para irregulares y excepciones.
const verbosConjugadosExactos = (() => {
    const automaticos =
        (typeof verbosConjugadosAutomaticos !== "undefined")
            ? normalizarDiccionarioExacto(verbosConjugadosAutomaticos)
            : {};

    const manuales =
        normalizarDiccionarioExacto(verbosConjugados);

    return { ...automaticos, ...manuales };
})();

const verbosBaseExactos =
    normalizarListaExacta(verbosBase);

const pronombresExactos =
    normalizarListaExacta(pronombres);

const relacionantesExactos =
    normalizarListaExacta(relacionantes);

const preposicionesExactas =
    normalizarListaExacta(preposiciones);

const adjetivosExactos =
    normalizarListaExacta(adjetivos);

const reflexivosExactos =
    normalizarListaExacta(pronombresReflexivosCuasiReflejos);


// ==================== PALABRAS AMBIGUAS ====================

const palabrasAmbiguas = {
    "como": [
        { tipo: "verbo", etiqueta: "VERBO — COMER", base: "comer", picto: "comer" },
        { tipo: "encabezador", etiqueta: "ENCABEZADOR", base: "como", picto: "como" }
    ],

    // JUEGO: sustantivo (el juego) o presente de JUGAR (yo juego).
    "juego": [
        { tipo: "sustantivo", etiqueta: "SUSTANTIVO", base: "juego", picto: "juego" },
        { tipo: "verbo", etiqueta: "VERBO — JUGAR", base: "jugar", picto: "jugar" }
    ],


    // V5.12.4 — PARTE puede ser sustantivo o forma conjugada de PARTIR.
    "parte": [
        { tipo: "sustantivo", etiqueta: "SUSTANTIVO", base: "parte", picto: "parte" },
        { tipo: "verbo", etiqueta: "VERBO — PARTIR", base: "partir", picto: "partir" }
    ],

    // V5.12: TOMAS/TOMÁS puede ser nombre propio o forma de TOMAR.
    "tomas": [
        { tipo: "sustantivo", etiqueta: "SUSTANTIVO PROPIO", base: "tomás", picto: "tomás" },
        { tipo: "verbo", etiqueta: "VERBO — TOMAR", base: "tomar", picto: "tomar" }
    ],
    "tomás": [
        { tipo: "sustantivo", etiqueta: "SUSTANTIVO PROPIO", base: "tomás", picto: "tomás" },
        { tipo: "verbo", etiqueta: "VERBO — TOMAR", base: "tomar", picto: "tomar" }
    ],

    "corto": [
        {
            tipo: "verbo",
            etiqueta: "VERBO",
            base: "cortar",
            picto: "cortar"
        },
        {
            tipo: "adjetivo",
            etiqueta: "ADJETIVO",
            base: "corto",
            picto: "corto"
        }
    ],

    "chico": [
        {
            tipo: "sustantivo",
            etiqueta: "SUSTANTIVO",
            base: "chico",
            picto: "chico sustantivo"
        },
        {
            tipo: "adjetivo",
            etiqueta: "ADJETIVO",
            base: "chico",
            picto: "chico adjetivo"
        }
    ],

    "chica": [
        {
            tipo: "sustantivo",
            etiqueta: "SUSTANTIVO",
            base: "chica",
            picto: "chica sustantivo"
        },
        {
            tipo: "adjetivo",
            etiqueta: "ADJETIVO",
            base: "chica",
            picto: "chica adjetivo"
        }
    ],

    "leo": [
        {
            tipo: "verbo",
            etiqueta: "VERBO",
            base: "leer",
            picto: "leer"
        },
        {
            tipo: "sustantivo",
            etiqueta: "SUSTANTIVO",
            base: "leo",
            picto: "leo"
        }
    ],

    "cocina": [
        {
            tipo: "verbo",
            etiqueta: "VERBO",
            base: "cocinar",
            picto: "cocinar"
        },
        {
            tipo: "sustantivo",
            etiqueta: "SUSTANTIVO",
            base: "cocina",
            picto: "cocina"
        }
    ],

    "planta": [
        {
            tipo: "sustantivo",
            etiqueta: "SUSTANTIVO",
            base: "planta",
            picto: "planta"
        },
        {
            tipo: "verbo",
            etiqueta: "VERBO",
            base: "plantar",
            picto: "plantar"
        }
    ],

    "sobre": [
        {
            tipo: "preposicion",
            etiqueta: "PREPOSICIÓN"
        },
        {
            tipo: "sustantivo",
            etiqueta: "SUSTANTIVO",
            base: "sobre",
            picto: "sobre"
        }
    ],

    // V5.14.29: categorías ambiguas confirmadas en la auditoría.
    "pescado": [
        { tipo: "sustantivo", etiqueta: "SUSTANTIVO", base: "pescado", picto: "pescado" },
        { tipo: "adjetivo", etiqueta: "ADJETIVO", base: "pescado", picto: "pescado" },
        { tipo: "verbo", etiqueta: "VERBO — PESCAR", base: "pescar", picto: "pescar" }
    ],
    "canto": [
        { tipo: "verbo", etiqueta: "VERBO — CANTAR", base: "cantar", picto: "cantar" },
        { tipo: "sustantivo", etiqueta: "SUSTANTIVO", base: "canto", picto: "canto" }
    ],

    "camino": [
        { tipo: "sustantivo", etiqueta: "SUSTANTIVO", base: "camino", picto: "camino" },
        { tipo: "verbo", etiqueta: "VERBO — CAMINAR", base: "caminar", picto: "caminar" }
    ],

    "bajo": [
        { tipo: "adjetivo", etiqueta: "ADJETIVO", base: "bajo", picto: "bajo" },
        { tipo: "preposicion", etiqueta: "PREPOSICIÓN" },
        { tipo: "verbo", etiqueta: "VERBO — BAJAR", base: "bajar", picto: "bajar" }
    ],

    "cuenta": [
        { tipo: "sustantivo", etiqueta: "SUSTANTIVO", base: "cuenta", picto: "cuenta" },
        { tipo: "verbo", etiqueta: "VERBO — CONTAR", base: "contar", picto: "contar" }
    ],

    "vino": [
        { tipo: "sustantivo", etiqueta: "SUSTANTIVO", base: "vino", picto: "vino" },
        { tipo: "verbo", etiqueta: "VERBO — VENIR", base: "venir", picto: "venir" }
    ],

    "prueba": [
        { tipo: "sustantivo", etiqueta: "SUSTANTIVO", base: "prueba", picto: "prueba" },
        { tipo: "verbo", etiqueta: "VERBO — PROBAR", base: "probar", picto: "probar" }
    ],

    "encuentro": [
        { tipo: "sustantivo", etiqueta: "SUSTANTIVO", base: "encuentro", picto: "encuentro" },
        { tipo: "verbo", etiqueta: "VERBO — ENCONTRAR", base: "encontrar", picto: "encontrar" }
    ],

    "recuerdo": [
        { tipo: "sustantivo", etiqueta: "SUSTANTIVO", base: "recuerdo", picto: "recuerdo" },
        { tipo: "verbo", etiqueta: "VERBO — RECORDAR", base: "recordar", picto: "recordar" }
    ],

    "trabajo": [
        { tipo: "sustantivo", etiqueta: "SUSTANTIVO", base: "trabajo", picto: "trabajo" },
        { tipo: "verbo", etiqueta: "VERBO — TRABAJAR", base: "trabajar", picto: "trabajar" }
    ],

    "paso": [
        { tipo: "sustantivo", etiqueta: "SUSTANTIVO", base: "paso", picto: "paso" },
        { tipo: "verbo", etiqueta: "VERBO — PASAR", base: "pasar", picto: "pasar" }
    ],

    "canto": [
        { tipo: "sustantivo", etiqueta: "SUSTANTIVO", base: "canto", picto: "canto" },
        { tipo: "verbo", etiqueta: "VERBO — CANTAR", base: "cantar", picto: "cantar" }
    ],

    "corte": [
        { tipo: "sustantivo", etiqueta: "SUSTANTIVO", base: "corte", picto: "corte" },
        { tipo: "verbo", etiqueta: "VERBO — CORTAR", base: "cortar", picto: "cortar" }
    ],

    "vale": [
        { tipo: "sustantivo", etiqueta: "SUSTANTIVO", base: "vale", picto: "vale" },
        { tipo: "verbo", etiqueta: "VERBO — VALER", base: "valer", picto: "valer" }
    ],

    "seco": [
        { tipo: "adjetivo", etiqueta: "ADJETIVO", base: "seco", picto: "seco" },
        { tipo: "verbo", etiqueta: "VERBO — SECAR", base: "secar", picto: "secar" }
    ],

    // V5.9.5 — Auditoría intensiva de choques reales entre vocabulario
    // cargado y formas verbales. Se agregan únicamente superficies que
    // pueden cumplir de verdad dos funciones según el contexto.
    "baño": [
        { tipo: "sustantivo", etiqueta: "SUSTANTIVO", base: "baño", picto: "baño" },
        { tipo: "verbo", etiqueta: "VERBO — BAÑAR", base: "bañar", picto: "bañar" }
    ],
    "pelo": [
        { tipo: "sustantivo", etiqueta: "SUSTANTIVO", base: "pelo", picto: "pelo" },
        { tipo: "verbo", etiqueta: "VERBO — PELAR", base: "pelar", picto: "pelar" }
    ],
    "pregunta": [
        { tipo: "sustantivo", etiqueta: "SUSTANTIVO", base: "pregunta", picto: "pregunta" },
        { tipo: "verbo", etiqueta: "VERBO — PREGUNTAR", base: "preguntar", picto: "preguntar" }
    ],
    "dado": [
        { tipo: "sustantivo", etiqueta: "SUSTANTIVO", base: "dado", picto: "dado" },
        { tipo: "verbo", etiqueta: "VERBO — DAR", base: "dar", picto: "dar" }
    ],
    "vestido": [
        { tipo: "sustantivo", etiqueta: "SUSTANTIVO", base: "vestido", picto: "vestido" },
        { tipo: "verbo", etiqueta: "VERBO — VESTIR", base: "vestir", picto: "vestir" }
    ],
    "salta": [
        { tipo: "sustantivo", etiqueta: "PROVINCIA — SALTA", base: "salta", picto: "salta provincia" },
        { tipo: "verbo", etiqueta: "VERBO — SALTAR", base: "saltar", picto: "saltar" }
    ],
    "río": [
        { tipo: "sustantivo", etiqueta: "SUSTANTIVO — RÍO", base: "río", picto: "río" },
        { tipo: "verbo", etiqueta: "VERBO — REÍR", base: "reír", picto: "reír" }
    ],
    "uno": [
        { tipo: "adjetivo", etiqueta: "ADJETIVO / NUMERAL", base: "uno", picto: "uno" },
        { tipo: "verbo", etiqueta: "VERBO — UNIR", base: "unir", picto: "unir" }
    ],
    "granizo": [
        { tipo: "sustantivo", etiqueta: "SUSTANTIVO", base: "granizo", picto: "granizo" },
        { tipo: "verbo", etiqueta: "VERBO — GRANIZAR", base: "granizar", picto: "granizar" }
    ],
    "plantas": [
        { tipo: "sustantivo", etiqueta: "SUSTANTIVO", base: "plantas", picto: "plantas" },
        { tipo: "verbo", etiqueta: "VERBO — PLANTAR", base: "plantar", picto: "plantar" }
    ],
    "corta": [
        { tipo: "adjetivo", etiqueta: "ADJETIVO", base: "corta", picto: "corta" },
        { tipo: "verbo", etiqueta: "VERBO — CORTAR", base: "cortar", picto: "cortar" }
    ],
    "cortas": [
        { tipo: "adjetivo", etiqueta: "ADJETIVO", base: "cortas", picto: "cortas" },
        { tipo: "verbo", etiqueta: "VERBO — CORTAR", base: "cortar", picto: "cortar" }
    ],
    "seca": [
        { tipo: "adjetivo", etiqueta: "ADJETIVO", base: "seca", picto: "seca" },
        { tipo: "verbo", etiqueta: "VERBO — SECAR", base: "secar", picto: "secar" }
    ],
    "secas": [
        { tipo: "adjetivo", etiqueta: "ADJETIVO", base: "secas", picto: "secas" },
        { tipo: "verbo", etiqueta: "VERBO — SECAR", base: "secar", picto: "secar" }
    ],
    "apagado": [
        { tipo: "adjetivo", etiqueta: "ADJETIVO", base: "apagado", picto: "apagado" },
        { tipo: "verbo", etiqueta: "VERBO — APAGAR", base: "apagar", picto: "apagar" }
    ],
    "encendido": [
        { tipo: "adjetivo", etiqueta: "ADJETIVO", base: "encendido", picto: "encendido" },
        { tipo: "verbo", etiqueta: "VERBO — ENCENDER", base: "encender", picto: "encender" }
    ],
    "prendido": [
        { tipo: "adjetivo", etiqueta: "ADJETIVO", base: "prendido", picto: "prendido" },
        { tipo: "verbo", etiqueta: "VERBO — PRENDER", base: "prender", picto: "prender" }
    ],
    "cerrado": [
        { tipo: "adjetivo", etiqueta: "ADJETIVO", base: "cerrado", picto: "cerrado" },
        { tipo: "verbo", etiqueta: "VERBO — CERRAR", base: "cerrar", picto: "cerrar" }
    ],
    "nevado": [
        { tipo: "adjetivo", etiqueta: "ADJETIVO", base: "nevado", picto: "nevado" },
        { tipo: "verbo", etiqueta: "VERBO — NEVAR", base: "nevar", picto: "nevar" }
    ],

    // V5.14.27: PASADO se trata como adjetivo, sin selector verbal.


    // V5.10.2 — SENTIDO puede ser sustantivo o participio de SENTIR.
    "sentido": [
        { tipo: "sustantivo", etiqueta: "SUSTANTIVO", base: "sentido", picto: "sentido" },
        { tipo: "verbo", etiqueta: "VERBO — SENTIR", base: "sentir", picto: "sentir" }
    ],

    "fui": [
        { tipo: "verbo", etiqueta: "VERBO — SER", base: "ser", picto: "ser" },
        { tipo: "verbo", etiqueta: "VERBO — IR", base: "ir", picto: "ir" }
    ],
    "fue": [
        { tipo: "verbo", etiqueta: "VERBO — SER", base: "ser", picto: "ser" },
        { tipo: "verbo", etiqueta: "VERBO — IR", base: "ir", picto: "ir" }
    ],
    "fuimos": [
        { tipo: "verbo", etiqueta: "VERBO — SER", base: "ser", picto: "ser" },
        { tipo: "verbo", etiqueta: "VERBO — IR", base: "ir", picto: "ir" }
    ],
    "fueron": [
        { tipo: "verbo", etiqueta: "VERBO — SER", base: "ser", picto: "ser" },
        { tipo: "verbo", etiqueta: "VERBO — IR", base: "ir", picto: "ir" }
    ],

    "viste": [
        { tipo: "verbo", etiqueta: "VERBO — VER", base: "ver", picto: "ver" },
        { tipo: "verbo", etiqueta: "VERBO — VESTIR", base: "vestir", picto: "vestir" }
    ],

    "me": [
        {
            tipo: "reflexivo",
            etiqueta: "REFLEXIVO"
        },
        {
            tipo: "pronombre",
            etiqueta: "PRONOMBRE"
        }
    ],

    "te": [
        {
            tipo: "reflexivo",
            etiqueta: "REFLEXIVO"
        },
        {
            tipo: "pronombre",
            etiqueta: "PRONOMBRE"
        }
    ],

    "se": [
        {
            tipo: "reflexivo",
            etiqueta: "REFLEXIVO"
        },
        {
            tipo: "pronombre",
            etiqueta: "PRONOMBRE"
        }
    ],

    "nos": [
        {
            tipo: "reflexivo",
            etiqueta: "REFLEXIVO"
        },
        {
            tipo: "pronombre",
            etiqueta: "PRONOMBRE"
        }
    ]
};


// ==================== ELECCIONES AMBIGUAS ====================

const eleccionesAmbiguas = {};

function obtenerOpcionesAmbiguas(palabra) {
    const exacta = normalizarTextoExacto(palabra);
    return palabrasAmbiguas[exacta] || null;
}

// V1.5: fuente única para la clasificación automática del editor y las respuestas.
// Primero se respetan las ambigüedades y las categorías protegidas; recién
// después se consulta el motor verbal. No modificar la selección manual.
const nombresPropiosProtegidos = new Set([
    "matías", "maría", "lucía", "sofía", "valentín", "agustín",
    "martina", "juan", "pedro", "camila", "julieta", "santiago"
]);
function interpretarGramaticaCompartida(palabra, anterior = "", siguiente = "") {
    const limpia = limpiarBordes(palabra);
    const exacta = normalizarTextoExacto(limpia);
    const opciones = obtenerOpcionesAmbiguas(limpia);
    if (opciones && opciones.length) {
        const elegida = opciones[0];
        return {tipo: elegida.tipo, ambiguas: opciones, base: elegida.base || exacta};
    }
    if (nombresPropiosProtegidos.has(exacta)) return {tipo:"sustantivo", propio:true, base:exacta};
    if (esReflexivosCuasiReflejos(limpia)) return {tipo:"reflexivo", base:exacta};
    if (esPreposicion(limpia)) return {tipo:"preposicion", base:exacta};
    if (esRelacionante(limpia)) return {tipo:"relacionante", base:exacta};
    if (esPronombre(limpia)) return {tipo:"pronombre", base:exacta};
    const raiz = obtenerRaizVerbal(limpia);
    if (raiz) return {tipo:"verbo", base:raiz};
    if (esAdjetivo(limpia)) return {tipo:"adjetivo", base:exacta};
    return {tipo:"sustantivo", base:exacta};
}

function claveAparicionAmbigua(indiceLinea, indicePalabra, palabra) {
    return `${indiceLinea}:${indicePalabra}:${normalizarTextoExacto(palabra)}`;
}


// ==================== SELECTOR DE AMBIGÜEDAD ====================

function crearSelectorAmbiguedad(opciones, seleccionActual, alCambiar) {

    // Si cada alternativa pertenece a una categoría distinta, mostramos
    // solamente la categoría (VERBO, SUSTANTIVO, etc.) para mantener el
    // selector limpio. Si hay dos opciones de la misma categoría, conservamos
    // la etiqueta completa para poder distinguirlas (ej.: SER / IR).
    const cantidadPorTipo = opciones.reduce((acum, opcion) => {
        acum[opcion.tipo] = (acum[opcion.tipo] || 0) + 1;
        return acum;
    }, {});

    const etiquetaVisible = opcion =>
        cantidadPorTipo[opcion.tipo] > 1
            ? opcion.etiqueta
            : ({
                verbo: "VERBO",
                sustantivo: "SUSTANTIVO",
                adjetivo: "ADJETIVO",
                preposicion: "PREPOSICIÓN",
                reflexivo: "REFLEXIVO",
                pronombre: "PRONOMBRE"
            }[opcion.tipo] || opcion.etiqueta);

    const contenedor = document.createElement("div");
    contenedor.className = "selector-ambiguedad no-descargar";

    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "boton-ambiguedad";
    boton.innerText = `${etiquetaVisible(seleccionActual).replace(/^SUSTANTIVO(?=\b|\s|$)/, "SUST.")} ▼`;

    const menu = document.createElement("div");
    menu.className = "menu-ambiguedad";

    opciones.forEach(opcion => {

        const item = document.createElement("button");
        item.type = "button";
        item.className = "opcion-ambiguedad";
        item.innerText = etiquetaVisible(opcion);

        item.addEventListener("click", evento => {
            evento.stopPropagation();

            menu.classList.remove("menu-ambiguedad-abierto");

            alCambiar(opcion);
        });

        menu.appendChild(item);
    });

    boton.addEventListener("click", evento => {
        evento.stopPropagation();

        document
            .querySelectorAll(".menu-ambiguedad-abierto")
            .forEach(otroMenu => {
                if (otroMenu !== menu) {
                    otroMenu.classList.remove("menu-ambiguedad-abierto");
                }
            });

        menu.classList.toggle("menu-ambiguedad-abierto");
    });

    contenedor.appendChild(boton);
    contenedor.appendChild(menu);

    return contenedor;
}


// Cerrar selector gramatical al tocar afuera

document.addEventListener("click", evento => {

    if (!evento.target.closest(".selector-ambiguedad")) {

        document
            .querySelectorAll(".menu-ambiguedad-abierto")
            .forEach(menu => {
                menu.classList.remove("menu-ambiguedad-abierto");
            });

    }
});


// ==================== PICTOGRAMA AMBIGUO ====================

function crearPictoAmbiguoSeleccionable(opciones, conceptoArasaac = null) {

    const picto = conceptoArasaac
        ? crearPictoLocalConArasaac(opciones, conceptoArasaac)
        : crearPictoSeleccionable(opciones);

    const botonEliminar =
        picto.querySelector(".eliminar-picto");

    if (botonEliminar) {
        botonEliminar.style.right = "auto";
        botonEliminar.style.left = "-8px";
    }

    return picto;
}


// ==================== RENDERIZAR AMBIGÜEDAD ====================

function renderizarInterpretacionAmbigua({
    opcion,
    filaPicto,
    filaSimbolo,
    filaTexto
}) {

    filaPicto.innerHTML = "";
    filaSimbolo.innerHTML = "";

    filaTexto.style.color = "";
    filaTexto.style.fontWeight = "";


    // ENCABEZADOR ambiguo: conserva el picto propio y no aplica símbolo verbal.
    if (opcion.tipo === "encabezador") {
        if (mostrarColores) { filaTexto.style.color = "black"; filaTexto.style.fontWeight = "normal"; }
        if (mostrarImagenes) {
            const fotos = obtenerPictos(opcion.picto);
            if (fotos.length) filaPicto.appendChild(crearPictoAmbiguoSeleccionable(fotos, opcion.picto));
            else if (typeof crearPictoArasaacExperimental === "function") filaPicto.appendChild(crearPictoArasaacExperimental(opcion.picto));
        }
        return;
    }

    // ==================== VERBO ====================

    if (opcion.tipo === "verbo") {

        if (mostrarColores) {
            filaTexto.style.color = "red";
            filaTexto.style.fontWeight = "bold";
        }

        if (mostrarSimbolos) {
            filaSimbolo.innerText = "=";
            filaSimbolo.style.color = "red";
        }

        if (mostrarImagenes) {

            const opcionesPicto =
                obtenerPictos(opcion.picto);

            if (opcionesPicto.length) {
                filaPicto.appendChild(
                    crearPictoAmbiguoSeleccionable(opcionesPicto, opcion.picto)
                );
            } else if (typeof crearPictoArasaacExperimental === "function") {
                // V5.14.23: las interpretaciones ambiguas sin imagen local
                // también consultan la API, como el resto de las palabras.
                filaPicto.appendChild(
                    crearPictoArasaacExperimental(opcion.picto)
                );
            }
        }

        return;
    }


    // ==================== REFLEXIVO / CUASI REFLEJO ====================

    if (opcion.tipo === "reflexivo") {

        if (mostrarColores) {
            filaTexto.style.color = "red";
            filaTexto.style.fontWeight = "bold";
        }

        if (mostrarSimbolos) {

            const img = document.createElement("img");

            img.src = simboloReflexivosCuasiReflejos;
            img.style.width = "40px";
            img.style.height = "40px";

            filaSimbolo.appendChild(img);
        }

        return;
    }


    // ==================== PRONOMBRE ====================

    if (opcion.tipo === "pronombre") {

        if (mostrarColores) {
            filaTexto.style.color = "black";
            filaTexto.style.fontWeight = "normal";
        }

        if (mostrarSimbolos) {

            const img = document.createElement("img");

            img.src = simboloPronombre;
            img.style.width = "40px";
            img.style.height = "40px";

            filaSimbolo.appendChild(img);
        }

        return;
    }


    // ==================== ADJETIVO ====================

    if (opcion.tipo === "adjetivo") {

        if (mostrarSimbolos) {

            const imgSimbolo =
                document.createElement("img");

            imgSimbolo.src = simboloAdjetivo;
            imgSimbolo.style.width = "40px";
            imgSimbolo.style.height = "40px";

            filaSimbolo.appendChild(imgSimbolo);
        }

        if (mostrarImagenes) {

            const opcionesPicto =
                obtenerPictos(opcion.picto);

            if (opcionesPicto.length) {
                filaPicto.appendChild(
                    crearPictoAmbiguoSeleccionable(opcionesPicto, opcion.picto)
                );
            } else if (typeof crearPictoArasaacExperimental === "function") {
                // V5.14.23: las interpretaciones ambiguas sin imagen local
                // también consultan la API, como el resto de las palabras.
                filaPicto.appendChild(
                    crearPictoArasaacExperimental(opcion.picto)
                );
            }
        }

        return;
    }


    // ==================== PREPOSICIÓN ====================

    if (opcion.tipo === "preposicion") {

        if (mostrarColores) {
            filaTexto.style.color = "blue";
            filaTexto.style.fontWeight = "bold";
        }

        // LAS PREPOSICIONES NO LLEVAN PICTOGRAMA

        return;
    }


    // ==================== SUSTANTIVO ====================

    if (opcion.tipo === "sustantivo") {

        if (mostrarColores) {
            filaTexto.style.color = "black";
            filaTexto.style.fontWeight = "normal";
        }

        if (mostrarImagenes) {

            const opcionesPicto =
                obtenerPictos(opcion.picto);

            if (opcionesPicto.length) {
                filaPicto.appendChild(
                    crearPictoAmbiguoSeleccionable(opcionesPicto, opcion.picto)
                );
            } else if (typeof crearPictoArasaacExperimental === "function") {
                // V5.14.23: las interpretaciones ambiguas sin imagen local
                // también consultan la API, como el resto de las palabras.
                filaPicto.appendChild(
                    crearPictoArasaacExperimental(opcion.picto)
                );
            }
        }

        return;
    }
}


// ==================== FUNCIONES AUX ====================

function resolverPalabraExactaOAlias(palabra) {

    const exacta = normalizarTextoExacto(palabra);

    return {
        exacta,
        alias: aplicarAlias(palabra)
    };
}

function estaEnLista(palabra, listaExacta) {

    const { exacta, alias } =
        resolverPalabraExactaOAlias(palabra);

    if (listaExacta.includes(exacta)) {
        return true;
    }

    if (alias) {
        const aliasExacto = normalizarTextoExacto(alias);
        return listaExacta.includes(aliasExacto);
    }

    return false;
}

function obtenerValorDiccionario(clave, diccionarioExacto) {

    const { exacta, alias } =
        resolverPalabraExactaOAlias(clave);

    if (
        Object.prototype.hasOwnProperty.call(
            diccionarioExacto,
            exacta
        )
    ) {
        return diccionarioExacto[exacta];
    }

    if (alias) {

        const aliasExacto =
            normalizarTextoExacto(alias);

        if (
            Object.prototype.hasOwnProperty.call(
                diccionarioExacto,
                aliasExacto
            )
        ) {
            return diccionarioExacto[aliasExacto];
        }
    }

    return null;
}

function esPronombre(palabra) {
    return estaEnLista(palabra, pronombresExactos);
}

function esRelacionante(palabra) {
    return estaEnLista(palabra, relacionantesExactos);
}

function esPreposicion(palabra) {
    return estaEnLista(palabra, preposicionesExactas);
}

// V5.14.29: -ADO/-ADA se trata como adjetivo por defecto,
// salvo sustantivos protegidos y participios de tiempos compuestos.
const sustantivosProtegidosAdo = new Set([
    "helado", "helados", "mercado", "mercados", "supermercado", "supermercados",
    "sábado", "sábados", "bebé", "bebés"
]);
const adjetivosAdoConfirmados = new Set([
    "sentado", "sentada", "sentados", "sentadas", "acostado", "acostada", "acostados", "acostadas",
    "colorado", "colorada", "colorados", "coloradas", "dorado", "dorada", "dorados", "doradas",
    "terminado", "terminada", "terminados", "terminadas", "guardado", "guardada", "guardados", "guardadas"
]);
const formasAuxiliarHaber = new Set([
    "he", "has", "ha", "hemos", "habéis", "han", "había", "habías", "habíamos",
    "habíais", "habían", "hube", "hubiste", "hubo", "hubimos", "hubisteis", "hubieron",
    "habré", "habrás", "habrá", "habremos", "habréis", "habrán",
    "habría", "habrías", "habríamos", "habríais", "habrían", "haya", "hayas",
    "hayamos", "hayáis", "hayan", "hubiera", "hubieras", "hubiéramos", "hubierais",
    "hubieran", "hubiese", "hubieses", "hubiésemos", "hubieseis", "hubiesen"
]);
function esAdjetivo(palabra) {
    const t = normalizarTextoExacto(palabra);
    if (sustantivosProtegidosAdo.has(t)) return false;
    if (adjetivosAdoConfirmados.has(t)) return true;
    if (/(?:ados|adas|ado|ada)$/.test(t)) return true;
    return ["pasado", "pasada", "próximo", "próxima", "cansado", "cansada", "cansados", "cansadas"].includes(t) || estaEnLista(palabra, adjetivosExactos);
}

function esReflexivosCuasiReflejos(palabra) {
    return estaEnLista(palabra, reflexivosExactos);
}

let permitirParticipioCompuestoActual = false;

function obtenerRaizVerbal(palabra) {
    // V5.14.29: excepciones léxicas y participios fuera de un tiempo compuesto.
    const t = normalizarTextoExacto(palabra);
    if (sustantivosProtegidosAdo.has(t) || nombresPropiosProtegidos.has(t) || ["ayer", "café", "panadería"].includes(t)) return null;
    if (/(?:ados|adas|ado|ada)$/.test(t) && !permitirParticipioCompuestoActual) return null;
    if (adjetivosAdoConfirmados.has(t) && !permitirParticipioCompuestoActual) return null;
    // V5.14.28: proteger sustantivos y adjetivos frente a falsas conjugaciones.
    // CAMINO mantiene su selector SUSTANTIVO / VERBO ya existente.
    if (["pasado", "pasada", "próximo", "próxima"].includes(t)) return null;
    if (["cansado", "cansada", "cansados", "cansadas", "mojado", "mojada", "mojados", "mojadas"].includes(t) && !permitirParticipioCompuestoActual) return null;

    const { exacta, alias } =
        resolverPalabraExactaOAlias(palabra);

    // V5.2: las categorías cerradas conocidas tienen prioridad sobre
    // cualquier inferencia verbal. Evita falsos positivos como EN -> IR
    // producidos por una forma regular generada accidentalmente.
    if (typeof esPreposicion === "function" && esPreposicion(exacta)) {
        return null;
    }

    if (reflexivosExactos.includes(exacta)) {
        return null;
    }

    // V5.10.2: O es conjunción y nunca debe entrar al motor verbal.
    // La protegemos antes de irregularidades/reglas para evitar falsos positivos.
    if (exacta === "o") {
        return null;
    }

    // V5.12.1: ESTO es demostrativo y nunca debe entrar al motor verbal.
    // Se protege antes de cualquier inferencia para conservar su categoría adjetiva.
    if (exacta === "esto") {
        return null;
    }

    // V5.13.5: ESTAS sin tilde es demostrativo, no verbo.
    // ESTÁS con tilde conserva su reconocimiento como forma de ESTAR.
    if (exacta === "estas" || exacta === "esta") {
        return null;
    }

    // V5.14.26: AYER es adverbio de tiempo, nunca verbo.
    if (exacta === "ayer") return null;

    // V5.14.24: CAFÉ es sustantivo/bebida; impedir falsa inferencia verbal.
    if (exacta === "café") {
        return null;
    }

    // V5.8.3: JUGO sin tilde es siempre el sustantivo/bebida.
    // El motor regular de JUGAR generaba artificialmente "jugo" (jug + o),
    // pero la forma verbal correcta es JUEGO y el pretérito es JUGÓ.
    // Conservamos JUGÓ -> JUGAR y evitamos que JUGO entre al motor verbal.
    if (exacta === "jugo") {
        return null;
    }

    // V3: las irregularidades explicitas tienen prioridad sobre las reglas
    // (por ejemplo ES -> SER, evitando la coincidencia regular con IR).
    if (typeof obtenerRaizVerbalIrregular === "function") {
        const raizIrregular = obtenerRaizVerbalIrregular(exacta);
        if (raizIrregular) return raizIrregular;
    }

    // V5.8.2: infinitivos con pronombre reflexivo enclítico.
    // Se reconocen gramaticalmente aunque tengan pictograma propio.
    // Esto evita que VESTIRSE quede fuera solo por existir en el diccionario visual.
    if (typeof esInfinitivoRegularNoCargado === "function" &&
        esInfinitivoRegularNoCargado(exacta) &&
        /(?:ar|er|ir)(?:me|te|se|nos)$/.test(exacta)) {
        return exacta;
    }

    // Luego intentamos resolver por reglas regulares.
    if (typeof obtenerRaizVerbalAutomatica === "function") {
        const raizAutomatica = obtenerRaizVerbalAutomatica(exacta);
        if (raizAutomatica) {
            // Si el infinitivo reflexivo no tiene picto propio (ej. LAVARSE),
            // reutiliza el del verbo base (LAVAR). Si sí tiene uno propio, lo conserva.
            const reflexivoInfinitivo = raizAutomatica.match(/^(.+(?:ar|er|ir))(?:me|te|se|nos)$/);
            if (reflexivoInfinitivo && !existePicto(raizAutomatica)) {
                const baseSinPronombre = reflexivoInfinitivo[1];
                if (verbosBaseExactos.includes(baseSinPronombre) && existePicto(baseSinPronombre)) {
                    return baseSinPronombre;
                }
            }
            return raizAutomatica;
        }
    }

    // V4: reconocimiento gramatical de regulares aunque el infinitivo no
    // esté cargado y aunque no exista pictograma. Evitamos forzar una
    // palabra que ya tiene una entrada visual propia: esos casos deben
    // declararse ambiguos cuando también sean verbales.
    if (typeof inferirInfinitivoRegularNoCargado === "function") {
        const inferida = inferirInfinitivoRegularNoCargado(exacta);
        if (inferida && !existePicto(exacta)) return inferida;
    }

    if (verbosConjugadosExactos[exacta]) {
        return verbosConjugadosExactos[exacta];
    }

    if (verbosBaseExactos.includes(exacta)) {
        return exacta;
    }

    if (alias) {

        const aliasExacto =
            normalizarTextoExacto(alias);

        if (reflexivosExactos.includes(aliasExacto)) {
            return null;
        }

        if (aliasExacto === "o") {
            return null;
        }

        if (typeof obtenerRaizVerbalIrregular === "function") {
            const raizAliasIrregular = obtenerRaizVerbalIrregular(aliasExacto);
            if (raizAliasIrregular) return raizAliasIrregular;
        }

        if (typeof esInfinitivoRegularNoCargado === "function" &&
            esInfinitivoRegularNoCargado(aliasExacto) &&
            /(?:ar|er|ir)(?:me|te|se|nos)$/.test(aliasExacto)) {
            return aliasExacto;
        }

        if (typeof obtenerRaizVerbalAutomatica === "function") {
            const raizAliasAutomatica = obtenerRaizVerbalAutomatica(aliasExacto);
            if (raizAliasAutomatica) {
                const reflexivoAliasInfinitivo = raizAliasAutomatica.match(/^(.+(?:ar|er|ir))(?:me|te|se|nos)$/);
                if (reflexivoAliasInfinitivo && !existePicto(raizAliasAutomatica)) {
                    const baseSinPronombre = reflexivoAliasInfinitivo[1];
                    if (verbosBaseExactos.includes(baseSinPronombre) && existePicto(baseSinPronombre)) {
                        return baseSinPronombre;
                    }
                }
                return raizAliasAutomatica;
            }
        }

        if (typeof inferirInfinitivoRegularNoCargado === "function") {
            const inferidaAlias = inferirInfinitivoRegularNoCargado(aliasExacto);
            if (inferidaAlias && !existePicto(aliasExacto)) return inferidaAlias;
        }

        if (verbosConjugadosExactos[aliasExacto]) {
            return verbosConjugadosExactos[aliasExacto];
        }

        if (verbosBaseExactos.includes(aliasExacto)) {
            return aliasExacto;
        }
    }

    return null;
}

function existePicto(clave) {
    return obtenerValorDiccionario(
        clave,
        pictogramasExactos
    ) !== null;
}

function obtenerPictos(clave) {

    const valor =
        obtenerValorDiccionario(
            clave,
            pictogramasExactos
        );

    if (!valor) return [];

    if (Array.isArray(valor)) {
        return valor.filter(Boolean);
    }

    return [valor];
}

function obtenerPicto(clave) {

    const opciones = obtenerPictos(clave);

    return opciones.length
        ? opciones[0]
        : "";
}


// ==================== COLOR EN FRASES COMPUESTAS ====================

function obtenerEstiloPalabraCompuesta(
    palabra,
    anterior = "",
    siguiente = ""
) {

    const limpia = limpiarBordes(palabra);
    const exacta = normalizarTextoExacto(limpia);
    const alias = aplicarAlias(limpia);
    const aliasExacto =
        alias ? normalizarTextoExacto(alias) : "";

    // Excepción contextual: ENTRE en el nombre propio ENTRE RÍOS es negro.
    // No cambia la preposición «entre» en ningún otro contexto.
    if (exacta === "entre" && normalizarTextoExacto(siguiente) === "ríos") {
        return { color: "black", negrita: false };
    }

    const esVerbo = !!obtenerRaizVerbal(limpia);

    if (esVerbo) {
        return {
            color: "red",
            negrita: true
        };
    }

    if (esReflexivosCuasiReflejos(limpia)) {
        return {
            color: "red",
            negrita: true
        };
    }

    if (esPreposicion(limpia)) {

        const esA =
            exacta === "a" ||
            aliasExacto === "a";

        const raizAnterior =
            obtenerRaizVerbal(
                limpiarBordes(anterior)
            );

        const siguienteLimpia =
            limpiarBordes(siguiente);

        const siguienteExacta =
            normalizarTextoExacto(siguienteLimpia);

        const siguienteAlias =
            aplicarAlias(siguienteLimpia);

        const siguienteAliasExacto =
            siguienteAlias
                ? normalizarTextoExacto(siguienteAlias)
                : "";

        const siguienteEsInfinitivo =
            verbosBaseExactos.includes(siguienteExacta) ||
            (typeof esInfinitivoRegularNoCargado === "function" &&
                esInfinitivoRegularNoCargado(siguienteExacta)) ||
            (
                siguienteAliasExacto &&
                (verbosBaseExactos.includes(siguienteAliasExacto) ||
                 (typeof esInfinitivoRegularNoCargado === "function" &&
                    esInfinitivoRegularNoCargado(siguienteAliasExacto)))
            );

        if (
            esA &&
            raizAnterior &&
            siguienteEsInfinitivo
        ) {
            return {
                color: "red",
                negrita: true
            };
        }

        return {
            color: "blue",
            negrita: true
        };
    }

    return {
        color: "black",
        negrita: false
    };
}


// ==================== MENÚS DE PICTOGRAMAS ====================

function cerrarMenusPictos(menuExcepto = null) {

    document
        .querySelectorAll(".menu-pictos-abierto")
        .forEach(menu => {

            if (menu !== menuExcepto) {
                menu.classList.remove(
                    "menu-pictos-abierto"
                );
            }

        });
}

// V5.10.1: los pictogramas cargados en GramaNick siguen siendo la
// opción principal, pero el selector también ofrece alternativas de ARASAAC.
// La consulta es complementaria: nunca reemplaza automáticamente el picto local.
function crearPictoLocalConArasaac(opcionesLocales, conceptoArasaac) {

    const locales = (Array.isArray(opcionesLocales) ? opcionesLocales : [opcionesLocales])
        .filter(Boolean);

    const concepto = Array.isArray(conceptoArasaac)
        ? conceptoArasaac
        : [conceptoArasaac];

    const conceptoPrincipal = concepto.find(Boolean) || "";
    const pictoInicial = crearPictoSeleccionable(locales);

    if (
        !locales.length ||
        !conceptoPrincipal ||
        typeof buscarPrimerPictoArasaacEntre !== "function"
    ) {
        return pictoInicial;
    }

    buscarPrimerPictoArasaacEntre(concepto, 12).then(opcionesArasaac => {
        if (!pictoInicial.isConnected || !opcionesArasaac.length) return;

        const imgActual = pictoInicial.querySelector("img");

        // Si la persona eliminó el picto mientras llegaba ARASAAC, respetamos
        // esa decisión y no lo hacemos reaparecer al completar el selector.
        if (imgActual && imgActual.style.display === "none") return;

        // Local siempre primero. ARASAAC solo suma alternativas no repetidas.
        // Si antes de terminar la consulta se eligió otra opción local, la
        // conservamos como imagen actual.
        const urlActual = imgActual ? imgActual.src : "";
        const localesOrdenados = locales.includes(urlActual)
            ? [urlActual, ...locales.filter(url => url !== urlActual)]
            : locales;

        const combinadas = [
            ...localesOrdenados,
            ...opcionesArasaac.filter(url => !locales.includes(url))
        ];

        if (combinadas.length === locales.length) return;

        const pictoCombinado = crearPictoSeleccionable(
            combinadas,
            conceptoPrincipal
        );

        pictoInicial.replaceWith(pictoCombinado);
    });

    return pictoInicial;
}

function crearPictoSeleccionable(opciones, conceptoArasaac = null) {

    const contenedor =
        document.createElement("div");

    contenedor.className =
        "picto-seleccionable";

    const img =
        document.createElement("img");

    img.src = opciones[0];

    contenedor.appendChild(img);


    // ==================== BOTÓN ELIMINAR ====================

    const botonEliminar =
        document.createElement("button");

    botonEliminar.type = "button";
    botonEliminar.className =
        "eliminar-picto no-descargar";
    botonEliminar.innerText = "×";

    botonEliminar.addEventListener(
        "click",
        evento => {

            evento.stopPropagation();

            img.style.display = "none";

            const flecha =
                contenedor.querySelector(
                    ".flecha-picto"
                );

            if (flecha) {
                flecha.style.display = "none";
            }

            const menu =
                contenedor.querySelector(
                    ".menu-pictos"
                );

            if (menu) {
                menu.classList.remove(
                    "menu-pictos-abierto"
                );
            }

            botonEliminar.style.display =
                "none";
        }
    );

    contenedor.appendChild(botonEliminar);

    if (opciones.length <= 1) {
        return contenedor;
    }


    // ==================== FLECHA ====================

    const flecha =
        document.createElement("button");

    flecha.type = "button";
    flecha.className =
        "flecha-picto no-descargar";
    flecha.innerText = "▼";

    contenedor.appendChild(flecha);


    // ==================== MENÚ ====================

    const menu =
        document.createElement("div");

    menu.className =
        "menu-pictos no-descargar";

    let cantidadVisibles = 0;
    const agregarOpciones = (lista) => lista.forEach(url => {

        const envoltorio = document.createElement("div");
        envoltorio.className = "opcion-picto-con-favorito";

        const opcion = document.createElement("img");
        opcion.src = url;
        opcion.className = "opcion-picto";

        opcion.addEventListener("click", evento => {
            evento.stopPropagation();
            img.src = url;
            menu.classList.remove("menu-pictos-abierto");
        });

        envoltorio.appendChild(opcion);

        // V5.6: favoritos solo para pictogramas provenientes de ARASAAC.
        if (
            conceptoArasaac &&
            typeof guardarFavoritoArasaac === "function" &&
            /static\.arasaac\.org\/pictograms\//i.test(url)
        ) {
            const estrella = document.createElement("button");
            estrella.type = "button";
            estrella.className = "favorito-picto no-descargar";

            const refrescarEstrellas = () => {
                const actual = typeof favoritoArasaac === "function"
                    ? favoritoArasaac(conceptoArasaac)
                    : null;
                menu.querySelectorAll(".favorito-picto").forEach(b => {
                    b.textContent = b.dataset.url === actual ? "★" : "☆";
                    b.classList.toggle("favorito-picto-activo", b.dataset.url === actual);
                });
            };

            estrella.dataset.url = url;
            estrella.addEventListener("click", evento => {
                evento.stopPropagation();
                const actual = favoritoArasaac(conceptoArasaac);
                guardarFavoritoArasaac(conceptoArasaac, actual === url ? null : url);
                refrescarEstrellas();
            });

            envoltorio.appendChild(estrella);
            requestAnimationFrame(refrescarEstrellas);
        }

        menu.appendChild(envoltorio);
        cantidadVisibles++;
    });
    agregarOpciones(opciones.slice(0, 12));
    if (opciones.length > 12 || conceptoArasaac) {
        const mas = document.createElement("button");
        mas.type = "button";
        mas.className = "ge-ver-mas-pictos no-descargar";
        mas.textContent = "+";
        mas.addEventListener("click", async evento => {
            evento.stopPropagation();
            mas.disabled = true;
            mas.textContent = "CARGANDO…";
            if (conceptoArasaac && !contenedor.dataset.geResultadosCompletos && typeof buscarPictogramasArasaac === "function") {
                // La API devuelve el catálogo completo; no cortar la respuesta a 12.
                const todos = await buscarPictogramasArasaac(conceptoArasaac, Infinity);
                const conocidos = new Set(opciones);
                todos.forEach(url => { if (!conocidos.has(url)) { opciones.push(url); conocidos.add(url); } });
                contenedor.dataset.geResultadosCompletos = "1";
            }
            agregarOpciones(opciones.slice(cantidadVisibles, cantidadVisibles + 12));
            mas.disabled = false;
            mas.textContent = "+";
            if (cantidadVisibles >= opciones.length) mas.remove();
            else menu.appendChild(mas);
        });
        menu.appendChild(mas);
    }

    contenedor.appendChild(menu);

    flecha.addEventListener(
        "click",
        evento => {

            evento.stopPropagation();

            const estabaAbierto =
                menu.classList.contains(
                    "menu-pictos-abierto"
                );

            cerrarMenusPictos(menu);

            if (estabaAbierto) {
                menu.classList.remove(
                    "menu-pictos-abierto"
                );
                return;
            }

            menu.classList.add(
                "menu-pictos-abierto"
            );

            menu.style.left = "50%";
            menu.style.right = "auto";
            menu.style.transform =
                "translateX(-50%)";

            requestAnimationFrame(() => {

                const rect =
                    menu.getBoundingClientRect();

                const margen = 10;

                if (rect.left < margen) {

                    const correccion =
                        margen - rect.left;

                    menu.style.transform =
                        `translateX(calc(-50% + ${correccion}px))`;
                }

                const rectCorregido =
                    menu.getBoundingClientRect();

                if (
                    rectCorregido.right >
                    window.innerWidth - margen
                ) {

                    const correccion =
                        rectCorregido.right -
                        (window.innerWidth - margen);

                    menu.style.transform =
                        `translateX(calc(-50% - ${correccion}px))`;
                }

            });
        }
    );

    return contenedor;
}


// Cerrar selector de pictos al tocar afuera

document.addEventListener(
    "click",
    evento => {

        const hizoClickEnSelector =
            evento.target.closest(
                ".picto-seleccionable"
            );

        if (!hizoClickEnSelector) {
            cerrarMenusPictos();
        }
    }
);


// ==================== ESTADO ====================

let mostrarSimbolos = true;
let mostrarImagenes = true;
let mostrarColores = true;

let tipografiaActual =
    "'Dreaming Outloud Pro', cursive";

let seleccionGuardada = null;

// ==================== V5.7 EXPERIMENTAL — SELECCIÓN MÚLTIPLE ====================
let seleccionMultipleActiva = false;

// V5.13: pictogramas elegidos manualmente para una ocurrencia concreta.
// La clave usa línea + posición del token para sobrevivir a re-renderizados
// (por ejemplo al prender/apagar Pictogramas, Símbolos o Color).
const pictosManualesPorOcurrencia = new Map();
let palabraObjetivoPictoManual = null;
let palabrasObjetivoPictoManual = [];
const gruposPictosManuales = new Map(); // clave primera palabra -> claves del grupo


function clavePictoManualDePalabra(palabra) {
    if (!palabra) return null;
    const linea = palabra.dataset.lineaIndice;
    const token = palabra.dataset.tokenIndice;
    return (linea !== undefined && token !== undefined) ? `${linea}:${token}` : null;
}

function abrirBuscadorPictoManual() {
    const palabras = palabrasSeleccionadasMultiples();
    if (!seleccionMultipleActiva || !palabras.length) {
        alert("Activá Selección ON y elegí las palabras para agregarles un picto.");
        return;
    }
    // Dos modos: hasta tres palabras consecutivas en la misma línea,
    // o cualquier cantidad de apariciones de la misma palabra.
    const nombres = palabras.map(p => normalizarTextoExacto(p.querySelector(".fila-texto")?.textContent || ""));
    const mismoNombre = nombres.every(n => n === nombres[0]);
    const indices = palabras.map(p => Number(p.dataset.tokenIndice));
    const mismaLinea = palabras.every(p => p.dataset.lineaIndice === palabras[0].dataset.lineaIndice);
    const consecutivas = mismaLinea && indices.every((n, i) => i === 0 || n === indices[i - 1] + 1);
    if (!(mismoNombre || (palabras.length <= 3 && consecutivas))) {
        alert("Seleccioná hasta 3 palabras consecutivas de una línea, o varias apariciones de la misma palabra.");
        return;
    }
    palabrasObjetivoPictoManual = palabras;
    palabraObjetivoPictoManual = palabras[0];
    const modal = document.getElementById("modalPictoManual");
    const input = document.getElementById("inputPictoManual");
    const resultados = document.getElementById("resultadosPictoManual");
    const estado = document.getElementById("estadoPictoManual");
    if (!modal || !input || !resultados || !estado) return;
    resultados.innerHTML = "";
    estado.textContent = "";
    input.value = "";
    modal.hidden = false;
    setTimeout(() => input.focus(), 0);
}

function cerrarBuscadorPictoManual() {
    const modal = document.getElementById("modalPictoManual");
    if (modal) modal.hidden = true;
    palabraObjetivoPictoManual = null;
    palabrasObjetivoPictoManual = [];
}

function buscarPictosLocalesGramaNick(termino, limite = 24) {
    if (typeof pictogramas === "undefined" || !pictogramas) return [];

    const consulta = normalizarTextoExacto(termino);
    if (!consulta) return [];

    const coincidencias = [];
    const vistos = new Set();
    const agregar = (url, concepto) => {
        if (!url || vistos.has(url) || coincidencias.length >= limite) return;
        vistos.add(url);
        coincidencias.push({ url, concepto, origen: "GramaNick" });
    };

    // Primero coincidencias exactas; después coincidencias parciales.
    const entradas = Object.entries(pictogramas);
    for (const [nombre, valor] of entradas) {
        if (normalizarTextoExacto(nombre) !== consulta) continue;
        (Array.isArray(valor) ? valor : [valor]).forEach(url => agregar(url, nombre));
    }
    for (const [nombre, valor] of entradas) {
        const clave = normalizarTextoExacto(nombre);
        if (clave === consulta || !clave.includes(consulta)) continue;
        (Array.isArray(valor) ? valor : [valor]).forEach(url => agregar(url, nombre));
        if (coincidencias.length >= limite) break;
    }
    return coincidencias;
}

function agregarResultadoPictoManual(resultado, termino) {
    const resultados = document.getElementById("resultadosPictoManual");
    if (!resultados) return;

    const boton = document.createElement("button");
    boton.type = "button";
    boton.title = resultado.origen === "GramaNick"
        ? `Usar picto cargado en GramaNick: ${resultado.concepto || termino}`
        : "Usar este pictograma de ARASAAC";

    const img = document.createElement("img");
    img.src = resultado.url;
    img.alt = resultado.concepto || termino;
    boton.appendChild(img);
    boton.addEventListener("click", () => elegirPictoManual(resultado.url, resultado.concepto || termino));
    resultados.appendChild(boton);
}

async function buscarPictoManual() {
    const input = document.getElementById("inputPictoManual");
    const resultados = document.getElementById("resultadosPictoManual");
    const estado = document.getElementById("estadoPictoManual");
    if (!input || !resultados || !estado) return;

    const termino = input.value.trim();
    if (!termino) {
        estado.textContent = "Escribí una palabra para buscar.";
        return;
    }

    estado.textContent = "Buscando…";
    resultados.innerHTML = "";

    // V5.13.1: una sola búsqueda combina los pictos ya cargados en GramaNick
    // con alternativas de ARASAAC. Los locales aparecen primero.
    const locales = buscarPictosLocalesGramaNick(termino, Infinity);
    let arasaac = [];
    if (typeof buscarPictogramasArasaac === "function") {
        const urls = await buscarPictogramasArasaac(termino, Infinity);
        const urlsLocales = new Set(locales.map(item => item.url));
        arasaac = urls
            .filter(url => !urlsLocales.has(url))
            .map(url => ({ url, concepto: termino, origen: "ARASAAC" }));
    }

    const combinados = [...locales, ...arasaac];
    if (!combinados.length) {
        estado.textContent = "No encontré pictogramas para esa búsqueda.";
        return;
    }

    estado.textContent = `Elegí un pictograma (${combinados.length} resultados).`;
    let mostrados = 0;
    const mas = document.createElement("button");
    mas.type = "button";
    mas.className = "ge-ver-mas-pictos";
    mas.textContent = "+";
    const mostrar = () => {
        const siguientes = combinados.slice(mostrados, mostrados + 12);
        siguientes.forEach(item => agregarResultadoPictoManual(item, termino));
        mostrados += siguientes.length;
        if (mostrados < combinados.length) resultados.appendChild(mas);
        else mas.remove();
        estado.textContent = `Mostrando ${mostrados} de ${combinados.length} pictogramas.`;
    };
    mas.addEventListener("click", mostrar);
    mostrar();
}

// V5.14.7: imagen local para una sola aparición de palabra, sin modificar diccionarios.
function cargarImagenPictoManual(evento) {
    const archivo = evento.target.files && evento.target.files[0];
    evento.target.value = "";
    if (!archivo) return;
    const estado = document.getElementById("estadoPictoManual");
    const resultados = document.getElementById("resultadosPictoManual");
    if (!archivo.type.startsWith("image/")) {
        if (estado) estado.textContent = "Elegí un archivo de imagen.";
        return;
    }
    const lector = new FileReader();
    lector.onload = () => {
        if (!palabraObjetivoPictoManual || !resultados) return;
        const url = lector.result;
        // La elección del archivo ya confirma el pictograma para la palabra seleccionada.
        elegirPictoManual(url, archivo.name);
    };
    lector.onerror = () => { if (estado) estado.textContent = "No se pudo leer la imagen."; };
    lector.readAsDataURL(archivo);
}

function aplicarGruposPictosManuales() {
    const resultado = document.getElementById("resultado");
    if (!resultado) return;
    for (const [primeraClave, grupo] of gruposPictosManuales) {
        const elementos = grupo.claves.map(clave => {
            const [linea, token] = clave.split(":");
            return Array.from(resultado.querySelectorAll(".palabra")).find(p => p.dataset.lineaIndice === linea && p.dataset.tokenIndice === token);
        });
        if (elementos.some(p => !p)) continue;
        elementos.forEach(p => {
            const fila = p.querySelector(".fila-picto");
            if (fila) fila.innerHTML = "";
        });
        if (!mostrarImagenes) continue;
        const primera = elementos[0];
        const ultima = elementos[elementos.length - 1];
        const fila = primera.querySelector(".fila-picto");
        if (!fila) continue;
        const picto = crearPictoSeleccionable([grupo.url], grupo.concepto);
        const centroPrimero = primera.offsetLeft + primera.offsetWidth / 2;
        const centroGrupo = (primera.offsetLeft + ultima.offsetLeft + ultima.offsetWidth) / 2;
        picto.style.transform = `translateX(${centroGrupo - centroPrimero}px)`;
        picto.style.position = "relative";
        picto.style.zIndex = "2";
        fila.appendChild(picto);
    }
}

// Actualiza solamente las filas de pictogramas afectadas. No vuelve a ejecutar
// mostrarPictos(), porque eso destruye las ediciones manuales del resultado.
function actualizarPictosManualesEnResultado() {
    const resultado = document.getElementById("resultado");
    if (!resultado) return;
    const porClave = new Map(Array.from(resultado.querySelectorAll(".palabra"))
        .map(p => [clavePictoManualDePalabra(p), p]));

    for (const [clave, manual] of pictosManualesPorOcurrencia) {
        const palabra = porClave.get(clave);
        const fila = palabra?.querySelector(".fila-picto");
        if (!fila) continue;
        fila.replaceChildren();
        if (mostrarImagenes) {
            fila.appendChild(crearPictoSeleccionable([manual.url], manual.concepto));
        }
    }
    // Para grupos, reutilizamos el posicionamiento que ya tenía GramaNick.
    aplicarGruposPictosManuales();
}

function elegirPictoManual(url, concepto) {
    const palabras = palabrasObjetivoPictoManual.slice();
    if (!palabras.length) return;
    const nombres = palabras.map(p => normalizarTextoExacto(p.querySelector(".fila-texto")?.textContent || ""));
    const mismoNombre = nombres.every(n => n === nombres[0]);
    const claves = palabras.map(clavePictoManualDePalabra);
    if (claves.some(c => !c)) return;

    // Si una nueva elección pisa parte de un grupo previo, retirar ese grupo.
    for (const [primera, grupo] of gruposPictosManuales) {
        if (grupo.claves.some(c => claves.includes(c))) gruposPictosManuales.delete(primera);
    }
    if (!mismoNombre && palabras.length > 1) {
        gruposPictosManuales.set(claves[0], { claves, url, concepto });
        claves.forEach(c => pictosManualesPorOcurrencia.delete(c));
    } else {
        claves.forEach(c => pictosManualesPorOcurrencia.set(c, { url, concepto }));
    }
    cerrarBuscadorPictoManual();
    actualizarPictosManualesEnResultado();
}

// Enter busca sin necesidad de tocar el botón.
document.addEventListener("keydown", evento => {
    const modal = document.getElementById("modalPictoManual");
    if (!modal || modal.hidden) return;
    if (evento.key === "Escape") cerrarBuscadorPictoManual();
    if (evento.key === "Enter" && document.activeElement?.id === "inputPictoManual") {
        evento.preventDefault();
        buscarPictoManual();
    }
});

document.addEventListener("click", evento => {
    const modal = document.getElementById("modalPictoManual");
    if (modal && !modal.hidden && evento.target === modal) cerrarBuscadorPictoManual();
});

function palabrasSeleccionadasMultiples() {
    const resultado = document.getElementById("resultado");
    if (!resultado) return [];
    return Array.from(resultado.querySelectorAll(".palabra.seleccion-multiple-activa"));
}

// V5.14.2: la foto puede seleccionarse como un bloque para usar la misma
// herramienta de Alineación (Izquierda / Centro / Derecha) que ya existe.
function fotosSeleccionadasMultiples() {
    const resultado = document.getElementById("resultado");
    if (!resultado) return [];
    return Array.from(resultado.querySelectorAll(".foto-actividad-resultado.seleccion-multiple-activa"));
}

function toggleSeleccionMultiple() {
    seleccionMultipleActiva = !seleccionMultipleActiva;

    const btn = document.getElementById("btnSeleccionMultiple");
    if (btn) {
        btn.innerText = seleccionMultipleActiva
            ? "Selección ON"
            : "Selección OFF";
        btn.classList.toggle("boton-on", seleccionMultipleActiva);
        btn.classList.toggle("boton-off", !seleccionMultipleActiva);
    }

    if (!seleccionMultipleActiva) {
        palabrasSeleccionadasMultiples().forEach(p =>
            p.classList.remove("seleccion-multiple-activa")
        );
        fotosSeleccionadasMultiples().forEach(foto =>
            foto.classList.remove("seleccion-multiple-activa")
        );
    }

    const seleccion = window.getSelection();
    if (seleccion) seleccion.removeAllRanges();
    seleccionGuardada = null;
}

// En modo múltiple, tocar el TEXTO de una palabra la agrega/quita de la selección.
// Fuera de este modo no modifica en absoluto el comportamiento existente.
document.addEventListener("click", evento => {
    if (!seleccionMultipleActiva) return;

    // V5.14.2: tocar una foto del resultado la selecciona/deselecciona como bloque.
    const foto = evento.target.closest && evento.target.closest(".foto-actividad-resultado");
    if (foto) {
        const resultado = document.getElementById("resultado");
        if (!resultado || !resultado.contains(foto)) return;
        evento.preventDefault();
        foto.classList.toggle("seleccion-multiple-activa");
        const seleccion = window.getSelection();
        if (seleccion) seleccion.removeAllRanges();
        seleccionGuardada = null;
        return;
    }

    const filaTexto = evento.target.closest && evento.target.closest(".fila-texto");
    if (!filaTexto) return;

    const resultado = document.getElementById("resultado");
    if (!resultado || !resultado.contains(filaTexto)) return;

    const palabra = filaTexto.closest(".palabra");
    if (!palabra) return;

    evento.preventDefault();
    palabra.classList.toggle("seleccion-multiple-activa");

    const seleccion = window.getSelection();
    if (seleccion) seleccion.removeAllRanges();
    seleccionGuardada = null;
});

// V1.16.5 experimental: interletrado manual, reversible por ficha.
// Conserva el texto, los pictogramas, los símbolos y los colores originales.
function toggleInterletradoSeleccion() {
    const resultado = document.getElementById("resultado");
    if (!resultado) return;
    let filas = [];
    const palabras = palabrasSeleccionadasMultiples();
    if (seleccionMultipleActiva && palabras.length) {
        filas = palabras.map(p => p.querySelector(".fila-texto")).filter(Boolean);
    } else {
        const actual = obtenerRangoSeleccionResultado();
        const rango = actual || (seleccionGuardada && !seleccionGuardada.collapsed
            ? seleccionGuardada.cloneRange() : null);
        if (!rango) return;
        filas = Array.from(resultado.querySelectorAll(".fila-texto")).filter(f => {
            try { return rango.intersectsNode(f); } catch (_) { return false; }
        });
    }
    if (!filas.length) return;
    const todasActivas = filas.every(f => f.dataset.interletradoManual === "1");
    filas.forEach(f => {
        if (todasActivas) {
            f.style.letterSpacing = "";
            delete f.dataset.interletradoManual;
        } else {
            f.style.letterSpacing = "2px";
            f.dataset.interletradoManual = "1";
        }
    });
}

function toggleNegritaSeleccion() {
    const resultado = document.getElementById("resultado");
    if (!resultado) return;

    const palabras = palabrasSeleccionadasMultiples();
    if (seleccionMultipleActiva && palabras.length) {
        const filas = palabras.map(p => p.querySelector(".fila-texto")).filter(Boolean);
        if (!filas.length) return;

        // Si TODA la selección ya está en negrita, la vuelve a peso normal.
        // Si hay alguna sin negrita, pone toda la selección en negrita.
        const todasEnNegrita = filas.every(f => f.dataset.negritaManual === "1");
        filas.forEach(f => {
            if (todasEnNegrita) {
                f.style.fontWeight = "400";
                f.dataset.negritaManual = "0";
            } else {
                f.style.fontWeight = "700";
                f.dataset.negritaManual = "1";
            }
        });
        return;
    }

    // También admite selección normal de texto, igual que las otras herramientas manuales.
    const rangoActual = obtenerRangoSeleccionResultado();
    const rango = rangoActual ||
        (seleccionGuardada && !seleccionGuardada.collapsed ? seleccionGuardada.cloneRange() : null);
    if (!rango) return;

    const filas = Array.from(resultado.querySelectorAll(".fila-texto")).filter(f => {
        try { return rango.intersectsNode(f); } catch (_) { return false; }
    });
    if (!filas.length) return;
    const todasEnNegrita = filas.every(f => f.dataset.negritaManual === "1");
    filas.forEach(f => {
        f.style.fontWeight = todasEnNegrita ? "400" : "700";
        f.dataset.negritaManual = todasEnNegrita ? "0" : "1";
    });
}

function aplicarColorAPalabrasMultiples(color) {
    const palabras = palabrasSeleccionadasMultiples();
    if (!seleccionMultipleActiva || !palabras.length) return false;

    palabras.forEach(palabra => {
        const filaTexto = palabra.querySelector(".fila-texto");
        if (!filaTexto) return;
        filaTexto.style.color = color;
        filaTexto.querySelectorAll(".texto-marcado-manual").forEach(marca => {
            marca.style.color = color;
        });
    });
    return true;
}

function agregarSimboloAPalabra(palabra, tipo) {
    const filaSimbolo = palabra && palabra.querySelector(".fila-simbolo");
    if (!filaSimbolo) return;

    if (tipo === "borrar") {
        filaSimbolo.replaceChildren();
        return;
    }

    filaSimbolo.style.position = "relative";

    const simbolo = document.createElement("span");
    simbolo.className = "simbolo-manual";
    simbolo.style.left = "50%";

    if (tipo === "verbo") {
        simbolo.classList.add("simbolo-manual-verbo");
        simbolo.textContent = "=";
    }

    if (tipo === "adjetivo") {
        simbolo.classList.add("simbolo-manual-adjetivo");
        const img = document.createElement("img");
        img.src = simboloAdjetivo;
        img.alt = "Símbolo de adjetivo";
        simbolo.appendChild(img);
    }

    if (tipo === "infinitivo") {
        simbolo.classList.add("simbolo-manual-adjetivo");
        const img = document.createElement("img");
        img.src = simboloVerboInfinitivo;
        img.alt = "Símbolo de verbo infinitivo";
        simbolo.appendChild(img);
    }

    if (tipo === "reflexivo") {
        simbolo.classList.add("simbolo-manual-adjetivo");
        const img = document.createElement("img");
        img.src = simboloReflexivosCuasiReflejos;
        img.alt = "Símbolo de pronombre reflexivo";
        simbolo.appendChild(img);
    }

    if (tipo === "pronombre") {
        simbolo.classList.add("simbolo-manual-adjetivo");
        const img = document.createElement("img");
        img.src = simboloPronombre;
        img.alt = "Símbolo de pronombre";
        simbolo.appendChild(img);
    }

    // AUDITORÍA 01: el Canva Docente reutiliza esta función para RELACIONANTES.
    // Reutilizamos el mismo recurso gráfico que el editor original (Y, PORQUE).
    if (tipo === "relacionante") {
        simbolo.classList.add("simbolo-manual-adjetivo");
        const img = document.createElement("img");
        img.src = simboloRelacionante;
        img.alt = "Símbolo de relacionante";
        simbolo.appendChild(img);
    }

    filaSimbolo.appendChild(simbolo);
}

function aplicarSimboloAPalabrasMultiples(tipo) {
    const palabras = palabrasSeleccionadasMultiples();
    if (!seleccionMultipleActiva || !palabras.length) return false;
    palabras.forEach(palabra => agregarSimboloAPalabra(palabra, tipo));
    return true;
}



// ==================== V5.9 EXPERIMENTAL — ALINEACIÓN + RENGLONES ====================

function lineasSeleccionadas() {
    const resultado = document.getElementById("resultado");
    if (!resultado) return [];

    let palabras = palabrasSeleccionadasMultiples();

    // También acepta una selección normal de texto si SELECCIÓN está OFF.
    if (!palabras.length) {
        const sel = window.getSelection();
        if (sel && sel.rangeCount && !sel.isCollapsed) {
            const rango = sel.getRangeAt(0);
            palabras = Array.from(resultado.querySelectorAll(".palabra")).filter(p => {
                try { return rango.intersectsNode(p); } catch (_) { return false; }
            });
        }
    }

    const vistas = [];
    palabras.forEach(p => {
        const linea = p.closest(".contenedor-linea");
        if (linea && !vistas.includes(linea)) vistas.push(linea);
    });
    return vistas;
}

function alinearSeleccion(alineacion) {
    const lineas = lineasSeleccionadas();
    const fotos = seleccionMultipleActiva ? fotosSeleccionadasMultiples() : [];
    if (!lineas.length && !fotos.length) return;

    lineas.forEach(linea => {
        linea.dataset.alineacionManual = alineacion;
        linea.style.justifyContent = alineacion;
        linea.style.width = "100%";
    });

    // La foto ya es un contenedor flex de ancho completo: cambiar justify-content
    // mueve la imagen sin alterar tamaño, posición en el texto ni lógica de CREAR.
    fotos.forEach(foto => {
        foto.dataset.alineacionManual = alineacion;
        foto.style.justifyContent = alineacion;
        foto.style.width = "100%";
    });
}

function agregarRenglonSeleccion() {
    const resultado = document.getElementById("resultado");
    if (!resultado) return;

    const palabras = palabrasSeleccionadasMultiples();
    if (!seleccionMultipleActiva || !palabras.length) return;

    // Un renglón por cada línea de texto alcanzada por la selección.
    const porLinea = new Map();
    palabras.forEach(p => {
        const linea = p.closest(".contenedor-linea");
        if (!linea) return;
        if (!porLinea.has(linea)) porLinea.set(linea, []);
        porLinea.get(linea).push(p);
    });

    porLinea.forEach((seleccionadas, linea) => {
        const todas = Array.from(linea.querySelectorAll(":scope > .palabra"));
        const indices = seleccionadas.map(p => todas.indexOf(p)).filter(i => i >= 0);
        if (!indices.length) return;
        const desde = Math.min(...indices);
        const hasta = Math.max(...indices);

        // Si ya existe exactamente ese renglón, volver a tocar lo quita.
        const existente = Array.from(linea.querySelectorAll(":scope > .renglon-manual"))
            .find(r => Number(r.dataset.desde) === desde && Number(r.dataset.hasta) === hasta);
        if (existente) {
            existente.remove();
        } else {
            const renglon = document.createElement("div");
            renglon.className = "renglon-manual";
            renglon.dataset.desde = desde;
            renglon.dataset.hasta = hasta;
            linea.appendChild(renglon);
        }
        actualizarRenglonesLinea(linea);
    });
}

function actualizarRenglonesLinea(linea) {
    if (!linea) return;
    const palabras = Array.from(linea.querySelectorAll(":scope > .palabra"));
    const base = linea.getBoundingClientRect();
    const renglones = Array.from(linea.querySelectorAll(":scope > .renglon-manual"));

    renglones.forEach((r, n) => {
        const a = palabras[Number(r.dataset.desde)];
        const b = palabras[Number(r.dataset.hasta)];
        if (!a || !b) return;
        const ra = a.getBoundingClientRect();
        const rb = b.getBoundingClientRect();
        const escalaX = base.width && linea.offsetWidth ? base.width / linea.offsetWidth : 1;
        const left = (ra.left - base.left) / (escalaX || 1);
        const right = (rb.right - base.left) / (escalaX || 1);
        r.style.left = `${left}px`;
        r.style.width = `${Math.max(45, right - left)}px`;
        r.style.bottom = `${-22 - (n * 24)}px`;
    });

    linea.style.marginBottom = renglones.length ? `${34 + (renglones.length - 1) * 24}px` : "10px";
}

function actualizarTodosLosRenglones() {
    const resultado = document.getElementById("resultado");
    if (!resultado) return;
    resultado.querySelectorAll(".contenedor-linea").forEach(actualizarRenglonesLinea);
}

window.addEventListener("resize", () => requestAnimationFrame(actualizarTodosLosRenglones));

// ==================== SUBRAYADO ====================

function obtenerRangoSeleccionResultado() {

    const resultado =
        document.getElementById("resultado");

    const seleccion =
        window.getSelection();

    if (!resultado || !seleccion) return null;
    if (!seleccion.rangeCount) return null;
    if (seleccion.isCollapsed) return null;

    const rango =
        seleccion.getRangeAt(0);

    // La selección tiene que empezar y terminar dentro del resultado.
    if (
        !resultado.contains(rango.startContainer) ||
        !resultado.contains(rango.endContainer)
    ) {
        return null;
    }

    return rango.cloneRange();
}


document.addEventListener(
    "selectionchange",
    () => {

        const rangoActual =
            obtenerRangoSeleccionResultado();

        if (rangoActual) {
            seleccionGuardada = rangoActual;
        }
    }
);


function subrayarSeleccion() {

    const resultado =
        document.getElementById("resultado");

    if (!resultado) return;

    // Cada vez que se toca SUBRAYAR intenta usar primero
    // la selección que existe en ese mismo momento.
    // Si el navegador ya la perdió al tocar el botón,
    // usa la última selección válida guardada.
    const rangoActual =
        obtenerRangoSeleccionResultado();

    const rango =
        rangoActual ||
        (seleccionGuardada && !seleccionGuardada.collapsed
            ? seleccionGuardada.cloneRange()
            : null);

    if (!rango) return;

    const walker =
        document.createTreeWalker(
            resultado,
            NodeFilter.SHOW_TEXT
        );

    const fragmentos = [];

    while (walker.nextNode()) {

        const nodo = walker.currentNode;

        const filaTexto =
            nodo.parentElement &&
            nodo.parentElement.closest(
                ".fila-texto"
            );

        if (!filaTexto) continue;

        if (!rango.intersectsNode(nodo)) {
            continue;
        }

        let inicio = 0;
        let fin = nodo.textContent.length;

        if (nodo === rango.startContainer) {
            inicio = rango.startOffset;
        }

        if (nodo === rango.endContainer) {
            fin = rango.endOffset;
        }

        if (inicio < fin) {
            fragmentos.push({
                nodo,
                inicio,
                fin
            });
        }
    }

    fragmentos
        .reverse()
        .forEach(fragmento => {

            const nodo = fragmento.nodo;
            const inicio = fragmento.inicio;
            const fin = fragmento.fin;

            if (fin < nodo.textContent.length) {
                nodo.splitText(fin);
            }

            let textoSeleccionado = nodo;

            if (inicio > 0) {
                textoSeleccionado =
                    nodo.splitText(inicio);
            }

            // Interruptor: al seleccionar de nuevo texto subrayado, quitar
            // únicamente ese subrayado, preservando el resto de la frase.
            const subrayadoExistente = textoSeleccionado.parentElement &&
                textoSeleccionado.parentElement.closest(".subrayado-manual");
            if (subrayadoExistente) {
                const padre = subrayadoExistente.parentNode;
                // Si la selección abarca solo una parte, separar el tramo
                // elegido para no quitar el subrayado de sus vecinos.
                if (subrayadoExistente.childNodes.length === 1 &&
                    subrayadoExistente.firstChild === textoSeleccionado) {
                    padre.insertBefore(textoSeleccionado, subrayadoExistente);
                    subrayadoExistente.remove();
                } else {
                    // El nodo seleccionado puede convivir con otros fragmentos.
                    const nuevoSubrayado = subrayadoExistente.cloneNode(false);
                    let vecino = textoSeleccionado.nextSibling;
                    while (vecino) {
                        const siguiente = vecino.nextSibling;
                        nuevoSubrayado.appendChild(vecino);
                        vecino = siguiente;
                    }
                    padre.insertBefore(textoSeleccionado, subrayadoExistente.nextSibling);
                    if (nuevoSubrayado.childNodes.length)
                        padre.insertBefore(nuevoSubrayado, textoSeleccionado.nextSibling);
                    if (!subrayadoExistente.childNodes.length) subrayadoExistente.remove();
                }
                return;
            }

            const subrayado =
                document.createElement("span");

            subrayado.className =
                "subrayado-manual";

            textoSeleccionado
                .parentNode
                .insertBefore(
                    subrayado,
                    textoSeleccionado
                );

            subrayado.appendChild(
                textoSeleccionado
            );
        });

    actualizarSubrayadoContinuo();

    const seleccion =
        window.getSelection();

    if (seleccion) {
        seleccion.removeAllRanges();
    }

    // Queda listo para guardar una selección nueva.
    seleccionGuardada = null;
}


// ==================== COLOR MANUAL DE TEXTO ====================

function colorearSeleccion(color) {

    const resultado =
        document.getElementById("resultado");

    if (!resultado) return;

    // Los renglones seleccionados admiten color sin añadir sobrerrenglón.
    // Se mantiene la selección para poder volver a cambiar el color.
    const renglones = [...renglonesNegrosSeleccionados].filter(
        r => r.isConnected && r.closest('#resultado')
    );
    if (renglones.length) {
        renglones.forEach(r => {
            r.style.borderBottomColor = color;
            r.dataset.colorRenglon = color;
        });
        return;
    }

    // En selección múltiple, una sola acción se aplica a todas las palabras marcadas.
    if (aplicarColorAPalabrasMultiples(color)) return;

    const rangoActual =
        obtenerRangoSeleccionResultado();

    const rango =
        rangoActual ||
        (seleccionGuardada && !seleccionGuardada.collapsed
            ? seleccionGuardada.cloneRange()
            : null);

    if (!rango) return;

    const walker =
        document.createTreeWalker(
            resultado,
            NodeFilter.SHOW_TEXT
        );

    const fragmentos = [];

    while (walker.nextNode()) {

        const nodo = walker.currentNode;

        const filaTexto =
            nodo.parentElement &&
            nodo.parentElement.closest(
                ".fila-texto"
            );

        if (!filaTexto) continue;

        if (!rango.intersectsNode(nodo)) {
            continue;
        }

        let inicio = 0;
        let fin = nodo.textContent.length;

        if (nodo === rango.startContainer) {
            inicio = rango.startOffset;
        }

        if (nodo === rango.endContainer) {
            fin = rango.endOffset;
        }

        if (inicio < fin) {
            fragmentos.push({
                nodo,
                inicio,
                fin
            });
        }
    }

    fragmentos
        .reverse()
        .forEach(fragmento => {

            const nodo = fragmento.nodo;
            const inicio = fragmento.inicio;
            const fin = fragmento.fin;

            if (fin < nodo.textContent.length) {
                nodo.splitText(fin);
            }

            let textoSeleccionado = nodo;

            if (inicio > 0) {
                textoSeleccionado =
                    nodo.splitText(inicio);
            }

            const marca =
                document.createElement("span");

            marca.className =
                "texto-marcado-manual";

            marca.style.color = color;

            textoSeleccionado
                .parentNode
                .insertBefore(
                    marca,
                    textoSeleccionado
                );

            marca.appendChild(
                textoSeleccionado
            );
        });

    // Conservamos la selección para poder aplicar otra acción (por ejemplo,
    // color + símbolo) sin tener que volver a marcar la palabra.
}


// ==================== SÍMBOLO MANUAL ====================

function agregarSimboloSeleccion(tipo) {

    const resultado =
        document.getElementById("resultado");

    if (!resultado) return;

    // En selección múltiple, agrega/borra el símbolo en todas las palabras marcadas.
    if (aplicarSimboloAPalabrasMultiples(tipo)) return;

    const rangoActual =
        obtenerRangoSeleccionResultado();

    const rango =
        rangoActual ||
        (seleccionGuardada && !seleccionGuardada.collapsed
            ? seleccionGuardada.cloneRange()
            : null);

    if (!rango) return;

    // Buscamos la palabra/fila a la que pertenece la selección.
    const inicio = rango.startContainer.nodeType === Node.TEXT_NODE
        ? rango.startContainer.parentElement
        : rango.startContainer;

    const fin = rango.endContainer.nodeType === Node.TEXT_NODE
        ? rango.endContainer.parentElement
        : rango.endContainer;

    const palabraInicio = inicio && inicio.closest
        ? inicio.closest(".palabra")
        : null;

    const palabraFin = fin && fin.closest
        ? fin.closest(".palabra")
        : null;

    if (!palabraInicio || !palabraFin) return;

    // Si se seleccionan varias palabras, usamos el centro visual de toda
    // la selección y colocamos el símbolo en la palabra que contiene ese centro.
    const rectRango = rango.getBoundingClientRect();
    if (!rectRango || (!rectRango.width && !rectRango.height)) return;

    const centroX = rectRango.left + (rectRango.width / 2);

    // IMPORTANTE: buscamos la palabra objetivo SOLO dentro de la misma
    // oración/línea donde está la selección. Antes se buscaba por X en todo
    // #resultado y, en la 2.ª/3.ª oración, podía coincidir con una palabra
    // de la primera línea que estuviera en la misma posición horizontal.
    const lineaObjetivo = palabraInicio.closest(".contenedor-linea");

    const palabras = Array.from(
        (lineaObjetivo || resultado).querySelectorAll(".palabra")
    ).filter(palabra => {
        const r = palabra.getBoundingClientRect();
        return centroX >= r.left && centroX <= r.right;
    });

    let palabraObjetivo = palabras[0] || palabraInicio;
    const filaSimbolo = palabraObjetivo.querySelector(".fila-simbolo");
    if (!filaSimbolo) return;

    // BORRAR SÍMBOLO: elimina solamente los símbolos de la palabra elegida.
    // No modifica el texto, el pictograma, el color ni ninguna otra parte.
    if (tipo === "borrar") {
        filaSimbolo.replaceChildren();

        // La selección queda disponible para otra corrección manual.
        return;
    }

    // El símbolo manual se posiciona DENTRO de la misma fila reservada
    // para los símbolos automáticos. Así queda justo arriba de lo marcado
    // y nunca se va hacia la parte superior de la página.
    filaSimbolo.style.position = "relative";

    const rectFilaSimbolo = filaSimbolo.getBoundingClientRect();
    const xLocal = centroX - rectFilaSimbolo.left;

    const simbolo = document.createElement("span");
    simbolo.className = "simbolo-manual";
    simbolo.style.left = xLocal + "px";

    if (tipo === "verbo") {
        simbolo.classList.add("simbolo-manual-verbo");
        simbolo.textContent = "=";
    }

    if (tipo === "adjetivo") {
        simbolo.classList.add("simbolo-manual-adjetivo");

        const img = document.createElement("img");
        img.src = simboloAdjetivo;
        img.alt = "Símbolo de adjetivo";
        simbolo.appendChild(img);
    }

    if (tipo === "infinitivo") {
        simbolo.classList.add("simbolo-manual-adjetivo");

        const img = document.createElement("img");
        img.src = simboloVerboInfinitivo;
        img.alt = "Símbolo de verbo infinitivo";
        simbolo.appendChild(img);
    }

    if (tipo === "reflexivo") {
        simbolo.classList.add("simbolo-manual-adjetivo");

        const img = document.createElement("img");
        img.src = simboloReflexivosCuasiReflejos;
        img.alt = "Símbolo de pronombre reflexivo";
        simbolo.appendChild(img);
    }

    if (tipo === "pronombre") {
        simbolo.classList.add("simbolo-manual-adjetivo");

        const img = document.createElement("img");
        img.src = simboloPronombre;
        img.alt = "Símbolo de pronombre";
        simbolo.appendChild(img);
    }

    filaSimbolo.appendChild(simbolo);

    // La selección queda disponible para otra corrección manual.
}


function actualizarSubrayadoContinuo() {

    const resultado =
        document.getElementById("resultado");

    if (!resultado) return;

    resultado
        .querySelectorAll(".subrayado-continuo")
        .forEach(linea => linea.remove());

    resultado
        .querySelectorAll(".contenedor-linea")
        .forEach(contenedor => {

            const subrayados = Array.from(
                contenedor.querySelectorAll(
                    ".subrayado-manual"
                )
            );

            if (!subrayados.length) return;

            const rectContenedor =
                contenedor.getBoundingClientRect();

            // Medimos el texto REAL de cada fragmento subrayado.
            // getBoundingClientRect() sobre el span puede quedar corto cuando
            // la palabra desborda el ancho mínimo/máximo de su contenedor.
            // Un Range sobre el contenido incluye hasta la última letra visible.
            const rectsTexto = subrayados
                .map(subrayado => {
                    const rangoTexto = document.createRange();
                    rangoTexto.selectNodeContents(subrayado);
                    const rect = rangoTexto.getBoundingClientRect();
                    rangoTexto.detach?.();
                    return rect;
                })
                .filter(rect => rect.width > 0 || rect.height > 0);

            if (!rectsTexto.length) return;

            const izquierda = Math.min(...rectsTexto.map(rect => rect.left));
            const derecha = Math.max(...rectsTexto.map(rect => rect.right));
            const abajo = Math.max(...rectsTexto.map(rect => rect.bottom));

            // IMPORTANTE: las líneas largas se reducen con transform: scale(...).
            // getBoundingClientRect() devuelve medidas YA escaladas, pero left/width/top
            // se asignan dentro del contenedor y luego el navegador vuelve a escalarlas.
            // Por eso el subrayado quedaba cada vez más corto cuanto más larga era la oración.
            // Convertimos las medidas visuales nuevamente a coordenadas internas del contenedor.
            const escalaX = contenedor.offsetWidth
                ? rectContenedor.width / contenedor.offsetWidth
                : 1;

            const escalaY = contenedor.offsetHeight
                ? rectContenedor.height / contenedor.offsetHeight
                : escalaX;

            const sx = escalaX || 1;
            const sy = escalaY || sx;

            const linea =
                document.createElement("div");

            linea.className =
                "subrayado-continuo";

            linea.style.left =
                `${(izquierda - rectContenedor.left) / sx}px`;

            linea.style.width =
                `${(derecha - izquierda) / sx}px`;

            linea.style.top =
                `${(abajo - rectContenedor.top) / sy + 5}px`;

            contenedor.appendChild(linea);
        });
}

// ==================== FUNCIONES ====================

function extraerPuntuacionFinal(texto) {

    const match =
        (texto || "").match(
            /[.,;:!?]+$/
        );

    return match ? match[0] : "";
}



// ==================== V5.9.1 — RENGLÓN DESDE EL CUADRO DE TEXTO ====================
const MARCA_RENGLON = "[[RENGLON]]";

function insertarRenglonEnTexto() {
    const textarea = document.getElementById("texto");
    if (!textarea) return;

    const inicio = textarea.selectionStart ?? textarea.value.length;
    const fin = textarea.selectionEnd ?? inicio;
    const antes = textarea.value.slice(0, inicio);
    const despues = textarea.value.slice(fin);

    // La marca queda en su propia línea para que CREAR la convierta
    // en un renglón gráfico real, independiente de la tipografía.
    const prefijo = antes && !antes.endsWith("\n") ? "\n" : "";
    const sufijo = despues.startsWith("\n") ? "" : "\n";
    const agregado = prefijo + MARCA_RENGLON + sufijo;

    textarea.value = antes + agregado + despues;
    const nuevaPosicion = antes.length + agregado.length;
    textarea.focus();
    textarea.setSelectionRange(nuevaPosicion, nuevaPosicion);
}

// ==================== V5.14.1 EXPERIMENTAL — FOTO UBICADA EN EL TEXTO ====================
// Igual que [[RENGLON]], la foto deja una marca en el editor. CREAR usa esa marca
// para colocar la imagen exactamente en ese punto del resultado.
// Cada foto tiene una marca y un archivo independientes.
const PATRON_FOTO = /\[\[FOTO_(\d+)\]\]/g;
const fotosActividad = new Map();
let proximoIdFoto = 1;
let posicionFotoPendiente = null;

function abrirSelectorFoto() {
    const input = document.getElementById("inputFotoActividad");
    const textarea = document.getElementById("texto");
    if (!input || !textarea) return;
    posicionFotoPendiente = textarea.selectionStart ?? textarea.value.length;
    input.value = "";
    input.click();
}

function insertarMarcaFotoEnTexto(marca) {
    if (typeof window.gnInsertPhotoInCell === "function" && window.gnInsertPhotoInCell(marca)) return;
    const textarea = document.getElementById("texto");
    if (!textarea) return;
    const inicio = posicionFotoPendiente ?? textarea.selectionStart ?? textarea.value.length;
    const texto = textarea.value;
    const comienzoLinea = texto.lastIndexOf("\n", inicio - 1) + 1;
    const finalEncontrado = texto.indexOf("\n", inicio);
    const finLinea = finalEncontrado === -1 ? texto.length : finalEncontrado;
    const contenido = texto.slice(comienzoLinea, finLinea);
    const ladoInicio = inicio - comienzoLinea <= finLinea - inicio;
    const punto = contenido.trim() ? (ladoInicio ? comienzoLinea : finLinea) : inicio;
    const antes = texto.slice(0, punto);
    const despues = texto.slice(punto);
    const agregado = contenido.trim() ? (ladoInicio ? marca + " " : " " + marca) : marca;
    textarea.value = antes + agregado + despues;
    const nuevaPosicion = antes.length + agregado.length;
    textarea.focus();
    textarea.setSelectionRange(nuevaPosicion, nuevaPosicion);
}

function cargarFotoActividad(evento) {
    const archivo = evento?.target?.files?.[0];
    if (!archivo || !archivo.type.startsWith("image/")) {
        posicionFotoPendiente = null;
        return;
    }
    const lector = new FileReader();
    lector.onload = function(e) {
        const id = proximoIdFoto++;
        fotosActividad.set(id, e.target.result);
        insertarMarcaFotoEnTexto(`[[FOTO_${id}]]`);
        posicionFotoPendiente = null;
        actualizarPreviewFotoActividad();
    };
    lector.readAsDataURL(archivo);
}

// V1.8: si el marcador se borró del editor, su foto ya no debe persistir
// en el resultado anterior. No eliminar las fotos que siguen referenciadas.
// Restablecer el estado previo a CREAR cuando el resultado queda vacío.
// Se controla el contenido real del resultado, no solamente el texto del editor:
// mientras la docente escribe sin generar, no deben mostrarse las acciones.
function gnSincronizarAccionesResultado() {
    const resultado = document.getElementById('resultado');
    const acciones = document.querySelector('.acciones-exportar-fijas');
    if (!resultado || !acciones) return;
    // Los controles de exportación solo corresponden a un resultado generado.
    // El atributo hidden y la clase CSS evitan que otras reglas de display
    // vuelvan a mostrarlos después de vaciar el editor.
    const hayActividad = resultado.children.length > 0;
    acciones.hidden = !hayActividad;
    acciones.classList.toggle('gn-sin-actividad', !hayActividad);
    acciones.style.display = hayActividad ? '' : 'none';
    if (!hayActividad) {
        const panel = document.querySelector('.ge-teacher-panel');
        if (panel) panel.hidden = true;
    }
}
function gnIniciarSincronizacionAccionesResultado() {
    const resultado = document.getElementById('resultado');
    if (!resultado) return;
    const observer = new MutationObserver(gnSincronizarAccionesResultado);
    observer.observe(resultado, { childList: true });
    gnSincronizarAccionesResultado();
}
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', gnIniciarSincronizacionAccionesResultado);
} else {
    gnIniciarSincronizacionAccionesResultado();
}

function sincronizarFotosConTexto() {
    const texto = document.getElementById('texto')?.value || '';
    // Cuando se vacía por completo el editor, no dejar el resultado anterior
    // visible. No modificar el resultado mientras aún exista contenido.
    if (!texto.trim()) {
        // ETAPA 2A: un vaciado completo marca el comienzo de otra actividad.
        // Descartar asociaciones por posición antes de que se escriba el nuevo texto.
        // No se ejecuta al corregir palabras, tildes ni puntuación con texto presente.
        pictosManualesPorOcurrencia.clear();
        gruposPictosManuales.clear();
        cerrarBuscadorPictoManual();
        const resultado = document.getElementById('resultado');
        if (resultado) resultado.replaceChildren();
        // Vaciado total: quitar los editores especiales visibles de la actividad anterior.
        // No se ejecuta al corregir una palabra, coma o tilde.
        ['gnUnirEditorContenedor', 'gnConjuntosEditorContenedor', 'gnRectaEditorContenedor', 'gnAngulosEditorContenedor'].forEach(id => {
            const host = document.getElementById(id);
            if (host) { host.replaceChildren(); host.hidden = true; }
        });
        const visual = document.getElementById('gnEditorVisual');
        if (visual) visual.replaceChildren();
        if (typeof seleccionMultipleActiva !== 'undefined' && seleccionMultipleActiva) toggleSeleccionMultiple();
        gnSincronizarAccionesResultado();
    }
    const ids = new Set([...texto.matchAll(/\[\[FOTO_(\d+)\]\]/g)].map(m => Number(m[1])));
    document.querySelectorAll('#resultado .foto-actividad-resultado[data-foto-id]').forEach(foto => {
        if (!ids.has(Number(foto.dataset.fotoId))) {
            const fila = foto.closest('.fila-foto-texto');
            foto.remove();
            if (fila && !fila.querySelector('.foto-actividad-resultado')) {
                // Si quedaba texto junto a la foto, conservarlo.
                while (fila.firstChild) fila.parentNode.insertBefore(fila.firstChild, fila);
                fila.remove();
            }
        }
    });
    actualizarPreviewFotoActividad();
}
function iniciarSincronizacionFotos() {
    const textarea = document.getElementById('texto');
    if (textarea) textarea.addEventListener('input', sincronizarFotosConTexto);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciarSincronizacionFotos);
else iniciarSincronizacionFotos();

function actualizarPreviewFotoActividad() {
    const preview = document.getElementById("previewFotoActividad");
    if (!preview) return;
    preview.replaceChildren();
    const textarea = document.getElementById("texto");
    const texto = textarea?.value || "";
    for (const [id, src] of fotosActividad) {
        if (!texto.includes(`[[FOTO_${id}]]`)) continue;
        const marco = document.createElement("div");
        marco.className = "preview-foto-marco";
        const img = document.createElement("img");
        img.src = src;
        img.alt = `Foto ${id} agregada a la actividad`;
        const quitar = document.createElement("button");
        quitar.type = "button";
        quitar.className = "quitar-foto-actividad";
        quitar.textContent = "×";
        quitar.title = `Quitar foto ${id}`;
        quitar.setAttribute("aria-label", `Quitar foto ${id}`);
        quitar.addEventListener("click", () => quitarFotoActividad(id));
        marco.append(img, quitar);
        preview.appendChild(marco);
    }
    preview.hidden = !preview.childElementCount;
}

function quitarFotoActividad(id) {
    fotosActividad.delete(id);
    const textarea = document.getElementById("texto");
    if (textarea) {
        textarea.value = textarea.value.replace(`[[FOTO_${id}]]`, "")
            .replace(/ +\n/g, "\n").replace(/\n +/g, "\n");
    }
    document.querySelectorAll(`#resultado .foto-actividad-resultado[data-foto-id="${id}"]`).forEach(el => el.remove());
    actualizarPreviewFotoActividad();
}

function ajustarTamanoFotoActividad(boton, delta) {
    const contenedor = boton.closest(".foto-actividad-resultado");
    const img = contenedor && contenedor.querySelector("img");
    if (!img) return;

    const actual = Number(contenedor.dataset.escalaFoto || 100);
    const siguiente = Math.max(30, Math.min(160, actual + delta));
    contenedor.dataset.escalaFoto = String(siguiente);
    img.style.width = siguiente + "%";
    img.style.maxWidth = "min(832px, 100%)";
    img.style.height = "auto";
}

function crearFotoActividadEnResultado(id) {
    const src = fotosActividad.get(Number(id));
    if (!src) return null;
    const contenedor = document.createElement("div");
    contenedor.className = "foto-actividad-resultado";
    contenedor.dataset.fotoId = String(id);
    contenedor.dataset.escalaFoto = "100";

    const marco = document.createElement("div");
    marco.className = "foto-actividad-marco-resultado";

    const controles = document.createElement("div");
    controles.className = "controles-tamano-foto no-exportar-foto";

    const menos = document.createElement("button");
    menos.type = "button";
    menos.textContent = "−";
    menos.title = "Achicar foto";
    menos.setAttribute("aria-label", "Achicar foto");
    menos.addEventListener("click", (evento) => {
        evento.stopPropagation();
        ajustarTamanoFotoActividad(menos, -10);
    });

    const mas = document.createElement("button");
    mas.type = "button";
    mas.textContent = "+";
    mas.title = "Agrandar foto";
    mas.setAttribute("aria-label", "Agrandar foto");
    mas.addEventListener("click", (evento) => {
        evento.stopPropagation();
        ajustarTamanoFotoActividad(mas, 10);
    });

    controles.append(menos, mas);

    const img = document.createElement("img");
    img.src = src;
    img.alt = "Foto de la actividad";
    marco.append(controles, img);
    contenedor.appendChild(marco);
    return contenedor;
}

// ==================== MOSTRAR PICTOS ====================

// ETAPA 2A (experimental): conservar las fichas existentes al volver a CREAR.
// La coincidencia se calcula por secuencia de palabras, no por índice fijo:
// insertar una palabra al principio no desplaza los pictogramas manuales.
function gnClaveFichaEtapa2A(ficha) {
    const texto = ficha.querySelector(".fila-texto")?.textContent || "";
    return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .toLocaleUpperCase("es").replace(/[.,;:!?¿¡]+/g, "").trim().replace(/\s+/g, " ");
}

function gnEmparejarFichasEtapa2A(anteriores, nuevas) {
    const a = anteriores.map(gnClaveFichaEtapa2A);
    const b = nuevas.map(gnClaveFichaEtapa2A);
    // Limitar la matriz para actividades enormes; en ese caso no trasplantar.
    if (a.length * b.length > 250000) return [];
    const dp = Array.from({length:a.length+1},()=>new Uint16Array(b.length+1));
    for(let i=a.length-1;i>=0;i--) for(let j=b.length-1;j>=0;j--)
        dp[i][j] = a[i] && a[i] === b[j] ? 1+dp[i+1][j+1] : Math.max(dp[i+1][j],dp[i][j+1]);
    const pares=[];
    let i=0,j=0;
    while(i<a.length && j<b.length) {
        if(a[i] && a[i]===b[j]) {pares.push([i,j]);i++;j++;}
        else if(dp[i+1][j]>=dp[i][j+1]) i++;
        else j++;
    }
    return pares;
}


// ETAPA 2B: restauración conservadora de estructura y formato.
// Solo se reutilizan elementos que siguen presentes; nunca se trasplantan
// a una actividad distinta por compartir una posición en pantalla.
function gnGuardarEstructura2B(resultado) {
    const lineas = [...resultado.querySelectorAll(".contenedor-linea")];
    const fichas = [...resultado.querySelectorAll(".palabra:not(.ge-mini-palabra)")];
    // Guardar la línea original ANTES de trasplantar fichas en la etapa 2A.
    const lineaOriginalPorFicha = new Map(fichas.map(f => [f, f.closest(".contenedor-linea")]));
    const especiales = [...resultado.children].filter(el =>
        el.matches(".gn-unir-resultado,.gn-conj-resultado,.gn-recta-resultado,.foto-actividad-resultado,.contenedor-renglon-escritura"));
    const clavesEspeciales = especiales.map(el => {
        if (el.matches(".gn-unir-resultado")) return "unir";
        if (el.matches(".gn-conj-resultado")) return "conjuntos";
        if (el.matches(".gn-recta-resultado")) return "recta";
        if (el.matches(".contenedor-renglon-escritura")) return "renglon";
        return "foto:" + (el.dataset.fotoId || el.querySelector("img")?.src || "");
    });
    return {lineas, fichas, lineaOriginalPorFicha, palabrasPorLinea: new Map(lineas.map(l=>[l,[...l.querySelectorAll(":scope > .palabra:not(.ge-mini-palabra)")]])), especiales, clavesEspeciales};
}
function gnRestaurarEstructura2B(antes, resultado, pares) {
    const nuevasFichas = [...resultado.querySelectorAll(".palabra:not(.ge-mini-palabra)")];
    const votos = new Map();
    for (const [i,j] of pares) {
        const viejaLinea=antes.lineaOriginalPorFicha.get(antes.fichas[i]);
        const nuevaLinea=nuevasFichas[j]?.closest(".contenedor-linea");
        if (!viejaLinea || !nuevaLinea) continue;
        const key=antes.lineas.indexOf(viejaLinea);
        if (key<0) continue;
        if (!votos.has(nuevaLinea)) votos.set(nuevaLinea,new Map());
        const cuenta=votos.get(nuevaLinea);
        cuenta.set(key,(cuenta.get(key)||0)+1);
    }
    const usados=new Set();
    for (const [nuevaLinea, cuenta] of votos) {
        const opciones=[...cuenta].sort((a,b)=>b[1]-a[1]);
        const elegido=opciones.find(([idx])=>!usados.has(idx));
        if (!elegido) continue;
        const [idx, cantidad]=elegido;
        const viejaLinea=antes.lineas[idx];
        const totalViejas=viejaLinea.querySelectorAll(":scope > .palabra:not(.ge-mini-palabra)").length;
        const totalNuevas=nuevaLinea.querySelectorAll(":scope > .palabra:not(.ge-mini-palabra)").length;
        // Evitar copiar formato a otra línea que solo coincide por una palabra suelta.
        if (cantidad < Math.max(1,Math.ceil(Math.min(totalViejas,totalNuevas)/2))) continue;
        usados.add(idx);
        if (viejaLinea.dataset.alineacionManual) {
            nuevaLinea.dataset.alineacionManual=viejaLinea.dataset.alineacionManual;
            nuevaLinea.style.justifyContent=viejaLinea.dataset.alineacionManual;
            nuevaLinea.style.width="100%";
        }
        // Los cuadros y mini renglones no son fichas de texto: conservar
        // el nodo editado solo cuando existe el mismo marcador en la misma línea.
        for (const selector of [":scope > .ge-image-slot",":scope > .ge-mini-palabra"]) {
            const viejos=[...viejaLinea.querySelectorAll(selector)];
            const nuevos=[...nuevaLinea.querySelectorAll(selector)];
            if (viejos.length===nuevos.length) nuevos.forEach((n,i)=>{
                const v=viejos[i];
                if (selector.includes("image-slot") && v.dataset.size!==n.dataset.size) return;
                n.replaceWith(v);
            });
        }
        // Renglones manuales: reubicar sus extremos usando las fichas
        // conservadas, en vez de reutilizar índices que pudieron desplazarse.
        const oldWords=antes.palabrasPorLinea.get(viejaLinea)||[];
        const newWords=[...nuevaLinea.querySelectorAll(":scope > .palabra:not(.ge-mini-palabra)")];
        for(const r of viejaLinea.querySelectorAll(":scope > .renglon-manual")) {
            const start=oldWords[Number(r.dataset.desde)], end=oldWords[Number(r.dataset.hasta)];
            const a=newWords.indexOf(start), b=newWords.indexOf(end);
            if(a<0||b<0||a>b) continue;
            r.dataset.desde=String(a);r.dataset.hasta=String(b);
            nuevaLinea.appendChild(r);
        }
    }
    // Fotos sueltas y actividades especiales: sus configuraciones siguen en
    // sus módulos. Mantener el resultado existente solo si el mismo tipo
    // continúa presente, sin inventar asociaciones con otras actividades.
    const nuevosEspeciales=[...resultado.children].filter(el =>
        el.matches(".gn-unir-resultado,.gn-conj-resultado,.gn-recta-resultado,.foto-actividad-resultado,.contenedor-renglon-escritura"));
    const usadosEspeciales=new Set();
    for(let i=0;i<antes.especiales.length;i++){
        const clave=antes.clavesEspeciales[i];
        const candidato=nuevosEspeciales.find(el=>!usadosEspeciales.has(el) && (
            clave==="unir" ? el.matches(".gn-unir-resultado") :
            clave==="conjuntos" ? el.matches(".gn-conj-resultado") :
            clave==="recta" ? el.matches(".gn-recta-resultado") :
            clave==="renglon" ? el.matches(".contenedor-renglon-escritura") :
            el.matches(".foto-actividad-resultado") && ("foto:"+(el.dataset.fotoId||el.querySelector("img")?.src||""))===clave
        ));
        if(!candidato) continue;
        usadosEspeciales.add(candidato);
        // No reemplazar los bloques interactivos: su render debe reflejar
        // la configuración más reciente del editor correspondiente.
        if(clave.startsWith("foto:") || clave==="renglon") candidato.replaceWith(antes.especiales[i]);
    }
    requestAnimationFrame(actualizarTodosLosRenglones);
    // El subrayado se actualiza al finalizar el ajuste de escala en
    // mostrarPictos, no antes de que termine ese proceso.
}

function crearNuevoResultado() {
    const resultado = document.getElementById("resultado");
    const estructuraAnterior2B = gnGuardarEstructura2B(resultado);
    const anteriores = estructuraAnterior2B.fichas;
    // Capturar las fichas reales antes de que mostrarPictos vacíe el resultado.
    // IMPORTANTE: no pintar manuales por índice antiguo en fichas NUEVAS.
    // Solo se restauran en palabras realmente emparejadas por la etapa 2A.
    const manualesPrevios2B = new Map(pictosManualesPorOcurrencia);
    pictosManualesPorOcurrencia.clear();
    mostrarPictos();
    const nuevas = Array.from(resultado.querySelectorAll(".palabra:not(.ge-mini-palabra)"));
    if (!anteriores.length || !nuevas.length) {
        if (!nuevas.length) { pictosManualesPorOcurrencia.clear(); gruposPictosManuales.clear(); }
        cerrarBuscadorPictoManual();
        return;
    }
    const pares = gnEmparejarFichasEtapa2A(anteriores,nuevas);
    const cambioClaves = new Map();
    const nuevosManuales = new Map();
    const nuevosAmbiguos = {};
    for(const [i,j] of pares) {
        const vieja=anteriores[i], nueva=nuevas[j];
        const claveVieja=clavePictoManualDePalabra(vieja);
        const claveNueva=clavePictoManualDePalabra(nueva);
        if(claveVieja && claveNueva) {
            cambioClaves.set(claveVieja,claveNueva);
            if(manualesPrevios2B.has(claveVieja))
                nuevosManuales.set(claveNueva,manualesPrevios2B.get(claveVieja));
        }
        // Una puntuación o tilde corregida debe verse en pantalla, sin
        // sustituir el resto de la ficha editada por la docente.
        const textoViejo=vieja.querySelector(".fila-texto");
        const textoNuevo=nueva.querySelector(".fila-texto");
        if(textoViejo && textoNuevo && textoViejo.textContent!==textoNuevo.textContent) {
            const spansViejos=textoViejo.querySelectorAll(":scope > span");
            const spansNuevos=textoNuevo.querySelectorAll(":scope > span");
            if(spansViejos.length===1 && spansNuevos.length===1)
                spansViejos[0].textContent=spansNuevos[0].textContent;
        }
        vieja.dataset.lineaIndice=nueva.dataset.lineaIndice;
        vieja.dataset.tokenIndice=nueva.dataset.tokenIndice;
        nueva.replaceWith(vieja);
    }
    // Reindexar las elecciones manuales y sus grupos para futuros renders.
    pictosManualesPorOcurrencia.clear();
    for(const [clave,manual] of nuevosManuales) pictosManualesPorOcurrencia.set(clave,manual);
    const gruposNuevos=[];
    for(const grupo of gruposPictosManuales.values()) {
        const claves=grupo.claves.map(c=>cambioClaves.get(c));
        if(claves.every(Boolean)) gruposNuevos.push({claves,url:grupo.url,concepto:grupo.concepto});
    }
    gruposPictosManuales.clear();
    for(const grupo of gruposNuevos) gruposPictosManuales.set(grupo.claves[0],grupo);
    gnRestaurarEstructura2B(estructuraAnterior2B, resultado, pares);
    cerrarBuscadorPictoManual();
}

function mostrarPictos() {

    const texto =
        document.getElementById("texto").value || "";

    const resultado =
        document.getElementById("resultado");

    seleccionGuardada = null;

    resultado.innerHTML = "";

    // No generar una línea vacía al pulsar CREAR sin texto.
    if (!texto.trim()) return;

    texto
        .split("\n")
        .forEach((linea, indiceLinea) => {

            const contenedorLinea =
                document.createElement("div");

            contenedorLinea.className =
                "contenedor-linea";

            // UNIR CON FLECHAS: bloque independiente, sin línea central en CREAR.
            const marcaUnir = linea.trim().match(/^\[\[UNIR_FLECHAS_(\d+)\]\]$/);
            if (marcaUnir && window.gnCrearBloqueUnir) {
                const bloque = window.gnCrearBloqueUnir(Number(marcaUnir[1]));
                if (bloque) resultado.appendChild(bloque);
                return;
            }

            // FORMAR CONJUNTOS: convertir el marcador en la actividad visual.
            const marcaConjuntos = linea.trim().match(/^\[\[FORMAR_CONJUNTOS_(\d+)\]\]$/);
            if (marcaConjuntos && window.gnCrearBloqueConjuntos) {
                const bloque = window.gnCrearBloqueConjuntos(Number(marcaConjuntos[1]));
                if (bloque) resultado.appendChild(bloque);
                return;
            }

            const marcaAngulos = linea.trim().match(/^\[\[TRAZADO_ANGULOS_(\d+)\]\]$/);
            if (marcaAngulos && window.gnCrearBloqueAngulos) {
                const bloque = window.gnCrearBloqueAngulos(Number(marcaAngulos[1]));
                if (bloque) resultado.appendChild(bloque);
                return;
            }
            // RECTA NUMÉRICA: marcador en el texto, visualización independiente.
            const marcaRecta = linea.trim().match(/^\[\[RECTA_NUMERICA_(\d+)\]\]$/);
            if (marcaRecta && window.gnCrearBloqueRecta) {
                const bloque = window.gnCrearBloqueRecta(Number(marcaRecta[1]));
                if (bloque) resultado.appendChild(bloque);
                return;
            }

            // V5.14.5: varias fotos independientes, cada una en su posición.
            const marcasFoto = [...linea.matchAll(PATRON_FOTO)];
            if (marcasFoto.length && linea.trim() === marcasFoto.map(m => m[0]).join(" ")) {
                marcasFoto.forEach(m => {
                    const foto = crearFotoActividadEnResultado(m[1]);
                    if (foto) resultado.appendChild(foto);
                });
                return;
            }
            const fotoInicial = linea.trimStart().match(/^\[\[FOTO_(\d+)\]\]/);
            const fotoFinal = linea.trimEnd().match(/\[\[FOTO_(\d+)\]\]$/);
            const fotoAlInicio = !!fotoInicial;
            const fotoAlFinal = !!fotoFinal && (!fotoInicial || fotoFinal.index !== linea.indexOf(fotoInicial[0]));
            if (fotoAlInicio) linea = linea.replace(fotoInicial[0], "").trimStart();
            if (fotoAlFinal) linea = linea.replace(fotoFinal[0], "").trimEnd();

            // Un [[RENGLON]] escrito desde el editor se transforma en una
            // línea gráfica continua. No son guiones bajos ni caracteres.
            if (linea.trim() === MARCA_RENGLON) {
                contenedorLinea.classList.add("contenedor-renglon-escritura");
                const renglon = document.createElement("div");
                renglon.className = "renglon-escritura";
                contenedorLinea.appendChild(renglon);
                resultado.appendChild(contenedorLinea);
                return;
            }

            // V5.12: conservar la sangría escrita en el editor. Los espacios
            // iniciales tienen intención pedagógica y no deben perderse al CREAR.
            const sangriaOriginal = (linea.match(/^[ \t]+/) || [""])[0];
            if (sangriaOriginal) {
                // V5.12.3: la sangría se aplica directamente al CONTENEDOR de la línea.
                // Así el flex no puede comprimir, limitar ni igualar el ancho de sangrías
                // largas. Cada espacio escrito en el editor suma ancho real sin tope.
                const textoEditor = document.getElementById("texto");
                const estiloEditor = window.getComputedStyle(textoEditor);
                const canvasMedida = document.createElement("canvas");
                const ctxMedida = canvasMedida.getContext("2d");
                ctxMedida.font = estiloEditor.font;
                const espaciosMedibles = sangriaOriginal.replace(/\t/g, "    ");
                const anchoSangria = ctxMedida.measureText(espaciosMedibles).width;
                contenedorLinea.style.paddingLeft = `${anchoSangria}px`;
            }

            const palabras =
                linea
                    .trimStart()
                    .split(/\s+/)
                    .filter(Boolean);

            for (
                let i = 0;
                i < palabras.length;
                i++
            ) {

                const palabraOriginal =
                    palabras[i];

                // V1.1: cuadro de respuesta de imagen, en el flujo de palabras.
                const matchCuadro = palabraOriginal.match(/^\[\[IMAGEN_([357])\]\]$/);
                if (matchCuadro) {
                    const cuadro = document.createElement('div');
                    cuadro.className = 'ge-image-slot';
                    cuadro.dataset.size = matchCuadro[1];
                    cuadro.dataset.slotId = 'imagen-' + indiceLinea + '-' + i;
                    cuadro.setAttribute('aria-label', 'Cuadro de imagen de ' + matchCuadro[1] + ' centímetros');
                    contenedorLinea.appendChild(cuadro);
                    continue;
                }
                // MINI RENGLONES: el texto original sigue siendo texto.
                // Se integra en la misma estructura de una palabra normal para
                // mantener exactamente la altura/alineación del resto de la frase.
                const matchMini = palabraOriginal.match(/^(_{3,})([.,!?;:]+)?$/);
                if (matchMini) {
                    const palabraMini = document.createElement('div');
                    palabraMini.className = 'palabra ge-mini-palabra';
                    palabraMini.dataset.lineaIndice = String(indiceLinea);
                    palabraMini.dataset.tokenIndice = String(i);
                    const pictoMini = document.createElement('div');
                    pictoMini.className = 'fila-picto';
                    const simboloMini = document.createElement('div');
                    simboloMini.className = 'fila-simbolo';
                    const textoMini = document.createElement('div');
                    textoMini.className = 'fila-texto';
                    textoMini.style.fontFamily = tipografiaActual;
                    const guiones = document.createElement('span');
                    guiones.className = 'ge-mini-slot';
                    guiones.textContent = matchMini[1];
                    textoMini.appendChild(guiones);
                    if (matchMini[2]) {
                        const puntuacionMini = document.createElement('span');
                        puntuacionMini.className = 'ge-mini-puntuacion';
                        puntuacionMini.textContent = matchMini[2];
                        textoMini.appendChild(puntuacionMini);
                    }
                    palabraMini.append(pictoMini, simboloMini, textoMini);
                    contenedorLinea.appendChild(palabraMini);
                    continue;
                }

                const palabraLimpia =
                    limpiarBordes(
                        palabraOriginal
                    );

                const opcionesAmbiguasPalabra =
                    obtenerOpcionesAmbiguas(
                        palabraLimpia
                    );

                const palabraExacta =
                    normalizarTextoExacto(
                        palabraLimpia
                    );

                const palabraAlias =
                    aplicarAlias(
                        palabraLimpia
                    );

                const palabraAnteriorOriginal =
                    palabras[i - 1] || "";

                const palabraSiguienteOriginal =
                    palabras[i + 1] || "";

                const palabraAnteriorLimpia =
                    limpiarBordes(
                        palabraAnteriorOriginal
                    );

                const palabraSiguienteLimpia =
                    limpiarBordes(
                        palabraSiguienteOriginal
                    );

                const palabraAnteriorExacta =
                    normalizarTextoExacto(
                        palabraAnteriorLimpia
                    );

                const palabraSiguienteExacta =
                    normalizarTextoExacto(
                        palabraSiguienteLimpia
                    );

                const palabraAnteriorAlias =
                    aplicarAlias(
                        palabraAnteriorLimpia
                    );

                const palabraSiguienteAlias =
                    aplicarAlias(
                        palabraSiguienteLimpia
                    );

                if (!palabraOriginal) {
                    continue;
                }

                const div =
                    document.createElement("div");

                div.className = "palabra";
                div.dataset.lineaIndice = String(indiceLinea);
                div.dataset.tokenIndice = String(i);

                const filaPicto =
                    document.createElement("div");

                filaPicto.className =
                    "fila-picto";

                const filaSimbolo =
                    document.createElement("div");

                filaSimbolo.className =
                    "fila-simbolo";

                const filaTexto =
                    document.createElement("div");

                filaTexto.className =
                    "fila-texto";

                filaTexto.style.fontFamily =
                    tipografiaActual;


                // =========================
                // BUSCAR FRASES DE HASTA 10 PALABRAS
                // =========================

                let fraseEncontrada = null;
                let palabrasConsumidas = 0;

                const maxPalabrasFrase =
                    Math.min(
                        10,
                        palabras.length - i
                    );

                for (
                    let longitud =
                        maxPalabrasFrase;

                    longitud > 0;

                    longitud--
                ) {

                    const grupoOriginal =
                        palabras
                            .slice(
                                i,
                                i + longitud
                            )
                            .join(" ");

                    const grupoLimpio =
                        palabras
                            .slice(
                                i,
                                i + longitud
                            )
                            .map(
                                p =>
                                    limpiarBordes(
                                        p
                                    )
                            )
                            .join(" ");

                    const grupoExacto =
                        normalizarTextoExacto(
                            grupoLimpio
                        );

                    // V5.8.7: una frase compuesta no debe "tragarse" una
                    // palabra que necesita selector gramatical. Por ejemplo,
                    // en "AÑO PASADO", PASADO debe conservar su propia
                    // interpretación ADJETIVO / VERBO y, al elegir ADJETIVO,
                    // mostrar el símbolo de adjetivo.
                    const contienePalabraAmbigua =
                        longitud > 1 &&
                        palabras
                            .slice(i, i + longitud)
                            .some(p =>
                                !!obtenerOpcionesAmbiguas(
                                    limpiarBordes(p)
                                )
                            );

                    // V5.14.26: estas tres expresiones tienen pictograma propio
                    // y deben permanecer juntas aunque alguna palabra sea ambigua.
                    const esExpresionTemporalFija =
                        grupoExacto === "semana pasada" ||
                        grupoExacto === "semana próxima" ||
                        grupoExacto === "pasado mañana";

                    if (contienePalabraAmbigua && !esExpresionTemporalFija) {
                        continue;
                    }

                    if (
                        Object.prototype
                            .hasOwnProperty
                            .call(
                                pictogramasExactos,
                                grupoExacto
                            )
                    ) {

                        fraseEncontrada = {
                            original:
                                grupoOriginal,

                            limpio:
                                grupoLimpio,

                            normalizado:
                                grupoExacto,

                            imagen:
                                pictogramasExactos[
                                    grupoExacto
                                ]
                        };

                        palabrasConsumidas =
                            longitud;

                        break;
                    }

                    const grupoAlias =
                        aplicarAlias(
                            grupoLimpio
                        );

                    if (grupoAlias) {

                        const grupoAliasExacto =
                            normalizarTextoExacto(
                                grupoAlias
                            );

                        if (
                            Object.prototype
                                .hasOwnProperty
                                .call(
                                    pictogramasExactos,
                                    grupoAliasExacto
                                )
                        ) {

                            fraseEncontrada = {
                                original:
                                    grupoOriginal,

                                limpio:
                                    grupoLimpio,

                                normalizado:
                                    grupoAliasExacto,

                                imagen:
                                    pictogramasExactos[
                                        grupoAliasExacto
                                    ]
                            };

                            palabrasConsumidas =
                                longitud;

                            break;
                        }
                    }
                }

                if (
                    fraseEncontrada &&
                    palabrasConsumidas > 1
                ) {
                    div.classList.add(
                        "frase-compuesta"
                    );
                }


                // =========================
                // AMBIGÜEDAD GRAMATICAL
                // =========================

                const esAmbiguaActiva =
                    !!opcionesAmbiguasPalabra &&
                    (
                        !fraseEncontrada ||
                        palabrasConsumidas === 1
                    );

                if (esAmbiguaActiva) {

                    fraseEncontrada = null;
                    palabrasConsumidas = 0;

                    const claveEleccion =
                        claveAparicionAmbigua(
                            indiceLinea,
                            i,
                            palabraLimpia
                        );

                    let indiceElegido =
                        eleccionesAmbiguas[
                            claveEleccion
                        ];

                    if (
                        typeof indiceElegido !==
                            "number" ||
                        !opcionesAmbiguasPalabra[
                            indiceElegido
                        ]
                    ) {

                        indiceElegido = 0;

                        eleccionesAmbiguas[
                            claveEleccion
                        ] = 0;
                    }

                    const opcionElegida =
                        opcionesAmbiguasPalabra[
                            indiceElegido
                        ];

                    const aplicarOpcion =
                        opcion => {

                            const nuevoIndice =
                                opcionesAmbiguasPalabra
                                    .indexOf(
                                        opcion
                                    );

                            eleccionesAmbiguas[
                                claveEleccion
                            ] = nuevoIndice;

                            renderizarInterpretacionAmbigua({
                                opcion,
                                filaPicto,
                                filaSimbolo,
                                filaTexto
                            });

                            const selectorViejo =
                                div.querySelector(
                                    ".selector-ambiguedad"
                                );

                            if (selectorViejo) {
                                selectorViejo.remove();
                            }

                            const selectorNuevo =
                                crearSelectorAmbiguedad(
                                    opcionesAmbiguasPalabra,
                                    opcion,
                                    aplicarOpcion
                                );

                            div.appendChild(
                                selectorNuevo
                            );
                        };

                    renderizarInterpretacionAmbigua({
                        opcion:
                            opcionElegida,
                        filaPicto,
                        filaSimbolo,
                        filaTexto
                    });

                    const selector =
                        crearSelectorAmbiguedad(
                            opcionesAmbiguasPalabra,
                            opcionElegida,
                            aplicarOpcion
                        );

                    div.appendChild(selector);
                }


                // =========================
                // VERBOS
                // =========================

                permitirParticipioCompuestoActual = formasAuxiliarHaber.has(palabraAnteriorExacta);
                const raizVerbal =
                    (esAmbiguaActiva || (fraseEncontrada && palabrasConsumidas > 1))
                        ? null
                        : obtenerRaizVerbal(
                            palabraLimpia
                        );

                const esInfinitivo =
                    verbosBaseExactos.includes(
                        palabraExacta
                    ) ||
                    (typeof esInfinitivoRegularNoCargado === "function" &&
                        esInfinitivoRegularNoCargado(palabraExacta)) ||
                    (
                        palabraAlias &&
                        (verbosBaseExactos.includes(
                            normalizarTextoExacto(
                                palabraAlias
                            )
                        ) ||
                        (typeof esInfinitivoRegularNoCargado === "function" &&
                            esInfinitivoRegularNoCargado(palabraAlias)))
                    );

                if (raizVerbal) {

                    if (mostrarColores) {
                        filaTexto.style.color =
                            "red";
                        filaTexto.style.fontWeight =
                            "bold";
                    }

                    if (mostrarSimbolos) {

                        if (esInfinitivo) {

                            const imgSimbolo =
                                document.createElement(
                                    "img"
                                );

                            imgSimbolo.src =
                                simboloVerboInfinitivo;

                            imgSimbolo.style.width =
                                "40px";

                            imgSimbolo.style.height =
                                "40px";

                            filaSimbolo.appendChild(
                                imgSimbolo
                            );

                        } else {

                            filaSimbolo.innerText =
                                "=";

                            filaSimbolo.style.color =
                                "red";
                        }
                    }

                    const opcionesVerbo =
                        obtenerPictos(
                            raizVerbal
                        );

                    if (mostrarImagenes) {

                        if (opcionesVerbo.length) {

                            const conceptosVerboArasaac =
                                (typeof obtenerCandidatosInfinitivoArasaac === "function")
                                    ? obtenerCandidatosInfinitivoArasaac(palabraLimpia, raizVerbal)
                                    : [raizVerbal];

                            const picto =
                                crearPictoLocalConArasaac(
                                    opcionesVerbo,
                                    conceptosVerboArasaac
                                );

                            filaPicto.appendChild(
                                picto
                            );

                        } else if (
                            typeof crearPictoArasaacExperimental === "function"
                        ) {
                            // V5 EXPERIMENTAL: si el verbo fue reconocido pero
                            // GramaNick no tiene imagen propia, ARASAAC completa
                            // solamente el pictograma faltante.
                            const conceptosVerboArasaac =
                                (typeof obtenerCandidatosInfinitivoArasaac === "function")
                                    ? obtenerCandidatosInfinitivoArasaac(palabraLimpia, raizVerbal)
                                    : [raizVerbal];

                            filaPicto.appendChild(
                                crearPictoArasaacExperimental(conceptosVerboArasaac)
                            );
                        }
                    }
                }


                // =========================
                // ADJETIVOS
                // =========================

                if (
                    !esAmbiguaActiva &&
                    esAdjetivo(
                        palabraLimpia
                    ) && !raizVerbal
                ) {

                    const imgSimbolo =
                        document.createElement(
                            "img"
                        );

                    imgSimbolo.src =
                        simboloAdjetivo;

                    imgSimbolo.style.width =
                        "40px";

                    imgSimbolo.style.height =
                        "40px";

                    if (mostrarSimbolos) {
                        filaSimbolo.appendChild(
                            imgSimbolo
                        );
                    }
                }


                // =========================
                // PRONOMBRES
                // =========================

                if (
                    !esAmbiguaActiva &&
                    esPronombre(
                        palabraLimpia
                    )
                ) {

                    const img =
                        document.createElement(
                            "img"
                        );

                    img.src =
                        simboloPronombre;

                    img.style.width =
                        "40px";

                    img.style.height =
                        "40px";

                    if (mostrarSimbolos) {
                        filaSimbolo.appendChild(
                            img
                        );
                    }
                }


                // =========================
                // REFLEXIVOS / CUASI REFLEJOS
                // =========================

                if (
                    !esAmbiguaActiva &&
                    esReflexivosCuasiReflejos(
                        palabraLimpia
                    )
                ) {

                    if (mostrarColores) {
                        filaTexto.style.color =
                            "red";
                        filaTexto.style.fontWeight =
                            "bold";
                    }

                    const img =
                        document.createElement(
                            "img"
                        );

                    img.src =
                        simboloReflexivosCuasiReflejos;

                    img.style.width =
                        "40px";

                    img.style.height =
                        "40px";

                    if (mostrarSimbolos) {
                        filaSimbolo.appendChild(
                            img
                        );
                    }
                }


                // =========================
                // RELACIONANTES
                // =========================

                if (
                    !esAmbiguaActiva &&
                    esRelacionante(
                        palabraLimpia
                    )
                ) {

                    const img =
                        document.createElement(
                            "img"
                        );

                    img.src =
                        simboloRelacionante;

                    img.style.width =
                        "40px";

                    img.style.height =
                        "40px";

                    if (mostrarSimbolos) {
                        filaSimbolo.appendChild(
                            img
                        );
                    }
                }


                // =========================
                // PREPOSICIONES
                // =========================

                if (
                    !esAmbiguaActiva &&
                    esPreposicion(
                        palabraLimpia
                    )
                ) {

                    const esEntreRios =
                        palabraExacta === "entre" &&
                        palabraSiguienteExacta === "ríos";

                    const palabraA =
                        palabraExacta === "a" ||
                        palabraAlias === "a";

                    // En IR + A + INFINITIVO, la A pertenece a la
                    // construccion verbal: debe verse ROJA. No convertimos
                    // globalmente la preposicion A en roja.
                    const raizSiguiente =
                        obtenerRaizVerbal(palabraSiguienteLimpia);

                    const siguienteAliasExacto = palabraSiguienteAlias
                        ? normalizarTextoExacto(palabraSiguienteAlias)
                        : "";

                    const siguienteEsInfinitivo =
                        !!raizSiguiente &&
                        (
                            verbosBaseExactos.includes(palabraSiguienteExacta) ||
                            (typeof esInfinitivoRegularNoCargado === "function" &&
                                esInfinitivoRegularNoCargado(palabraSiguienteExacta)) ||
                            (
                                siguienteAliasExacto &&
                                (verbosBaseExactos.includes(siguienteAliasExacto) ||
                                 (typeof esInfinitivoRegularNoCargado === "function" &&
                                    esInfinitivoRegularNoCargado(siguienteAliasExacto)))
                            )
                        );

                    const raizAnterior =
                        obtenerRaizVerbal(palabraAnteriorLimpia);

                    // La estructura que queremos marcar es especificamente
                    // IR + A + INFINITIVO (VA A LAVAR, VAMOS A COMER...).
                    const anteriorIniciaFraseVerbal =
                        raizAnterior === "ir" ||
                        raizAnterior === "aprender";

                    const esFraseVerbal =
                        palabraA &&
                        siguienteEsInfinitivo &&
                        anteriorIniciaFraseVerbal;

                    if (mostrarColores) {

                        if (esEntreRios) {
                            filaTexto.style.color = "black";
                            filaTexto.style.fontWeight = "normal";
                        } else if (esFraseVerbal) {

                            filaTexto.style.color =
                                "red";

                            filaTexto.style.fontWeight =
                                "bold";

                        } else {

                            filaTexto.style.color =
                                "blue";

                            filaTexto.style.fontWeight =
                                "bold";
                        }
                    }
                }


                // =========================
                // PICTOGRAMA FRASE / PALABRA
                // =========================

                if (
                    fraseEncontrada &&
                    mostrarImagenes &&
                    !raizVerbal &&
                    !esAmbiguaActiva
                ) {

                    const opcionesFrase =
                        Array.isArray(
                            fraseEncontrada.imagen
                        )
                            ? fraseEncontrada
                                .imagen
                                .filter(Boolean)
                            : fraseEncontrada.imagen
                                ? [
                                    fraseEncontrada
                                        .imagen
                                ]
                                : [];

                    if (
                        opcionesFrase.length
                    ) {

                        const picto =
                            crearPictoLocalConArasaac(
                                opcionesFrase,
                                fraseEncontrada.normalizado || fraseEncontrada.limpio
                            );

                        filaPicto.appendChild(
                            picto
                        );
                    }

                    i +=
                        palabrasConsumidas - 1;

                } else if (
                    !raizVerbal &&
                    !esAmbiguaActiva
                ) {

                    const opcionesSimple =
                        obtenerPictos(
                            palabraLimpia
                        );

                    if (mostrarImagenes) {

                        if (opcionesSimple.length) {

                            const conceptoArasaac =
                                palabraAlias || palabraLimpia;

                            const picto =
                                crearPictoLocalConArasaac(
                                    opcionesSimple,
                                    conceptoArasaac
                                );

                            filaPicto.appendChild(
                                picto
                            );

                        } else if (
                            typeof crearPictoArasaacExperimental === "function"
                        ) {
                            // V5 EXPERIMENTAL: palabra simple sin pictograma
                            // local. Conservamos intactas todas las prioridades
                            // anteriores y consultamos ARASAAC solo al final.
                            const conceptoArasaac =
                                palabraAlias || palabraLimpia;

                            filaPicto.appendChild(
                                crearPictoArasaacExperimental(conceptoArasaac)
                            );
                        }
                    }
                }


                // Si hay una frase compuesta, sus palabras deben consumirse
                // aunque los pictogramas estén apagados. De lo contrario,
                // la frase se renderiza una vez como compuesto y luego sus
                // palabras vuelven a procesarse individualmente.
                if (
                    fraseEncontrada &&
                    !mostrarImagenes &&
                    !raizVerbal &&
                    !esAmbiguaActiva &&
                    palabrasConsumidas > 1
                ) {
                    i += palabrasConsumidas - 1;
                }


                // =========================
                // TEXTO
                // =========================

                if (
                    fraseEncontrada &&
                    !raizVerbal &&
                    palabrasConsumidas > 1
                ) {

                    filaTexto.style.color = "";
                    filaTexto.style.fontWeight = "";

                    const palabrasFrase =
                        palabras.slice(
                            i -
                            (
                                palabrasConsumidas -
                                1
                            ),
                            i + 1
                        );

                    palabrasFrase.forEach(
                        (
                            palabraFrase,
                            indiceFrase
                        ) => {

                            const span =
                                document.createElement(
                                    "span"
                                );

                            const puntuacion =
                                indiceFrase ===
                                palabrasFrase.length - 1
                                    ? extraerPuntuacionFinal(
                                        palabraFrase
                                    )
                                    : "";

                            const sinPuntuacion =
                                palabraFrase.replace(
                                    /[.,;:!?]+$/g,
                                    ""
                                );

                            span.innerText =
                                sinPuntuacion.toUpperCase() +
                                puntuacion;

                            if (mostrarColores) {

                                const anterior =
                                    indiceFrase > 0
                                        ? palabrasFrase[
                                            indiceFrase - 1
                                        ]
                                        : "";

                                const siguiente =
                                    indiceFrase <
                                    palabrasFrase.length - 1
                                        ? palabrasFrase[
                                            indiceFrase + 1
                                        ]
                                        : "";

                                const estilo =
                                    obtenerEstiloPalabraCompuesta(
                                        palabraFrase,
                                        anterior,
                                        siguiente
                                    );

                                span.style.color =
                                    estilo.color;

                                span.style.fontWeight =
                                    estilo.negrita
                                        ? "bold"
                                        : "normal";
                            }

                            filaTexto.appendChild(
                                span
                            );
                        }
                    );

                } else {

                    const textoMostrar =
                        (
                            palabraOriginal ||
                            ""
                        ).toUpperCase();

                    const spanTexto =
                        document.createElement(
                            "span"
                        );

                    spanTexto.innerText =
                        textoMostrar;

                    filaTexto.appendChild(
                        spanTexto
                    );
                }

                // V5.13: una elección manual tiene prioridad visual solo en
                // esta ocurrencia, sin modificar el diccionario ni ARASAAC global.
                const clavePictoManual = `${indiceLinea}:${i}`;
                const pictoManual = pictosManualesPorOcurrencia.get(clavePictoManual);
                if (pictoManual) {
                    filaPicto.innerHTML = "";
                    if (mostrarImagenes) {
                        filaPicto.appendChild(
                            crearPictoSeleccionable([pictoManual.url], pictoManual.concepto)
                        );
                    }
                }

                div.appendChild(filaPicto);
                div.appendChild(filaSimbolo);
                div.appendChild(filaTexto);

                contenedorLinea.appendChild(
                    div
                );
            }

            if (fotoAlInicio || fotoAlFinal) {
                const filaMixta = document.createElement("div");
                filaMixta.className = "fila-foto-texto";
                if (fotoAlFinal && !fotoAlInicio) filaMixta.classList.add("foto-despues-texto");
                const primera = fotoAlInicio ? crearFotoActividadEnResultado(fotoInicial[1]) : null;
                const ultima = fotoAlFinal ? crearFotoActividadEnResultado(fotoFinal[1]) : null;
                if (primera) { primera.classList.add("foto-en-renglon"); filaMixta.appendChild(primera); }
                filaMixta.appendChild(contenedorLinea);
                if (ultima) { ultima.classList.add("foto-en-renglon"); filaMixta.appendChild(ultima); }
                resultado.appendChild(filaMixta);
            } else {
                resultado.appendChild(contenedorLinea);
            }
        });


    aplicarGruposPictosManuales();

    // =========================
    // AJUSTAR TODAS LAS LÍNEAS
    // =========================

    requestAnimationFrame(() => {

        const lineas =
            resultado.querySelectorAll(
                ".contenedor-linea"
            );

        if (!lineas.length) {
            return;
        }

        const anchoDisponible =
            resultado.clientWidth;

        let escalaGeneral = 1;

        lineas.forEach(linea => {

            linea.style.transform =
                "none";

            linea.style.transformOrigin =
                "left top";

            linea.style.marginBottom =
                "10px";

            const anchoLinea =
                linea.scrollWidth;

            if (
                anchoLinea >
                anchoDisponible
            ) {

                const escalaNecesaria =
                    anchoDisponible /
                    anchoLinea;

                if (
                    escalaNecesaria <
                    escalaGeneral
                ) {
                    escalaGeneral =
                        escalaNecesaria;
                }
            }
        });

        lineas.forEach(linea => {

            linea.style.transform =
                `scale(${escalaGeneral})`;

            linea.style.transformOrigin =
                "left top";

            const altoOriginal =
                linea.offsetHeight;

            const espacioQueSobra =
                altoOriginal *
                (
                    1 -
                    escalaGeneral
                );

            // Si el usuario alineó esta línea manualmente, la línea ocupa todo el ancho
            // y conserva su justificación aunque cambien pictos/símbolos/color.
            if (linea.dataset.alineacionManual) {
                linea.style.width = "100%";
                linea.style.justifyContent = linea.dataset.alineacionManual;
            }

            // Los renglones manuales necesitan espacio propio debajo de la línea.
            if (!linea.querySelector(":scope > .renglon-manual")) {
                linea.style.marginBottom = `${10 - espacioQueSobra}px`;
            }
        });

        requestAnimationFrame(() => {
            actualizarTodosLosRenglones();
            // ETAPA 2B: medir el subrayado DESPUÉS del ajuste final de escala
            // de las líneas. Antes se calculaba durante la restauración, cuando
            // mostrarPictos todavía tenía pendiente este ajuste.
            actualizarSubrayadoContinuo();
        });

    });
}


// ==================== BOTONES ====================

function cambiarTipografia() {

    const selector =
        document.getElementById(
            "tipografia"
        );

    tipografiaActual =
        selector.value;

    document.fonts.ready.then(() => {
        mostrarPictos();
    });
}

function toggleSimbolos() {

    mostrarSimbolos =
        !mostrarSimbolos;

    const btn =
        document.getElementById(
            "btnSimbolos"
        );

    btn.innerText =
        mostrarSimbolos
            ? "Símbolos ON"
            : "Símbolos OFF";

    btn.classList.toggle(
        "boton-on",
        mostrarSimbolos
    );

    btn.classList.toggle(
        "boton-off",
        !mostrarSimbolos
    );

    mostrarPictos();
}

function togglePictos() {

    mostrarImagenes =
        !mostrarImagenes;

    const btn =
        document.getElementById(
            "btnPictos"
        );

    btn.innerText =
        mostrarImagenes
            ? "Pictogramas ON"
            : "Pictogramas OFF";

    btn.classList.toggle(
        "boton-on",
        mostrarImagenes
    );

    btn.classList.toggle(
        "boton-off",
        !mostrarImagenes
    );

    mostrarPictos();
}

function toggleColor() {

    mostrarColores =
        !mostrarColores;

    const btn =
        document.getElementById(
            "btnColor"
        );

    btn.innerText =
        mostrarColores
            ? "Color ON"
            : "Color OFF";

    btn.classList.toggle(
        "boton-on",
        mostrarColores
    );

    btn.classList.toggle(
        "boton-off",
        !mostrarColores
    );

    mostrarPictos();
}


// ==================== MARGEN SEGURO PARA EXPORTAR ====================

function prepararResultadoParaExportar(resultado) {

    const original = {
        paddingLeft:
            resultado.style.paddingLeft,

        paddingRight:
            resultado.style.paddingRight,
        width: resultado.style.width,
        minWidth: resultado.style.minWidth,
        maxWidth: resultado.style.maxWidth,
        overflowX: resultado.style.overflowX,
        overflowY: resultado.style.overflowY
    };

    const base =
        resultado.getBoundingClientRect();

    let minLeft = base.left;
    let maxRight = base.right;

    resultado
        .querySelectorAll("*")
        .forEach(elemento => {

            if (
                elemento.classList &&
                elemento.classList.contains(
                    "no-descargar"
                )
            ) {
                return;
            }

            const r =
                elemento.getBoundingClientRect();

            if (
                r.width <= 0 ||
                r.height <= 0
            ) {
                return;
            }

            minLeft =
                Math.min(
                    minLeft,
                    r.left
                );

            maxRight =
                Math.max(
                    maxRight,
                    r.right
                );
        });

    const seguridad = 12;

    resultado.style.paddingLeft =
        `${
            Math.max(
                0,
                base.left - minLeft
            ) +
            seguridad
        }px`;

    resultado.style.paddingRight =
        `${
            Math.max(
                0,
                maxRight - base.right
            ) +
            seguridad
        }px`;

    // La exportación tiene un ancho mínimo estable (A4 a 96 ppp).
    // Si un renglón es más largo, crece el lienzo, nunca el texto/pictograma.
    // No se modifica el tamaño ni la disposición del editor visible.
    const anchoNecesario = Math.ceil(maxRight - base.left +
        Math.max(0, maxRight - base.right) + seguridad * 2);
    resultado.style.minWidth = "0";
    resultado.style.maxWidth = "none";
    resultado.style.width = `${Math.max(794, anchoNecesario)}px`;
    // Solo en exportación: impedir que overflow-x:auto recorte letras a la izquierda.
    resultado.style.overflowX = "visible";
    resultado.style.overflowY = "visible";
    resultado.style.paddingLeft = `${parseFloat(resultado.style.paddingLeft) + 18}px`;

    return () => {

        resultado.style.paddingLeft = original.paddingLeft;
        resultado.style.paddingRight = original.paddingRight;
        resultado.style.width = original.width;
        resultado.style.minWidth = original.minWidth;
        resultado.style.maxWidth = original.maxWidth;
        resultado.style.overflowX = original.overflowX;
        resultado.style.overflowY = original.overflowY;
    };
}


// Limpia exclusivamente los últimos 3 píxeles CSS de la captura.
// El material tiene padding inferior; no altera el contenido ni el marco en pantalla.
function limpiarBordeInferiorExportacion(canvas) {
    const contexto = canvas.getContext("2d");
    if (contexto) {
        const alto = Math.min(6, canvas.height); // html2canvas usa scale: 2
        contexto.fillStyle = "#ffffff";
        contexto.fillRect(0, canvas.height - alto, canvas.width, alto);
    }
    return canvas;
}

// V1.2 EXPERIMENTAL — APÓSTOL 6
// Recorta SOLO el espacio blanco sobrante a la derecha del PNG.
// Conserva exactamente la altura original y todo el margen inferior.
// Se aplica al mismo canvas para COPIAR y DESCARGAR.
function ajustarBordeDerechoExportacion(canvas) {
    // No recortar el espacio blanco de las oraciones cortas: el ancho mínimo
    // es de 794 píxeles CSS (1588 píxeles con la escala de exportación 2).
    // El lienzo ya se ensancha en prepararResultadoParaExportar si hace falta.
    return canvas;
}

// ==================== DESCARGAR IMAGEN ====================

function descargarImagen() {

    const resultado =
        document.getElementById(
            "resultado"
        );

    resultado.classList.add(
        "modo-descarga"
    );

    const restaurarMargenesExportacion =
        prepararResultadoParaExportar(
            resultado
        );

    requestAnimationFrame(() => {

        html2canvas(
            resultado,
            {
                useCORS: true,
                allowTaint: false,
                backgroundColor:
                    "#ffffff",
                scale: 2,

                ignoreElements:
                    elemento => {

                        return (
                            elemento.classList &&
                            elemento.classList.contains(
                                "no-descargar"
                            )
                        );
                    }
            }
        )
        .then(canvas => {

            limpiarBordeInferiorExportacion(canvas);
            const canvasAjustado = ajustarBordeDerechoExportacion(canvas);

            resultado.classList.remove(
                "modo-descarga"
            );

            restaurarMargenesExportacion();

            const link =
                document.createElement(
                    "a"
                );

            link.download =
                "gramanick.png";

            link.href =
                canvasAjustado.toDataURL(
                    "image/png"
                );

            link.click();
        })
        .catch(error => {

            resultado.classList.remove(
                "modo-descarga"
            );

            restaurarMargenesExportacion();

            console.error(error);
        });

    });
}


// ==================== COPIAR IMAGEN ====================

function copiarImagen() {

    const resultado =
        document.getElementById(
            "resultado"
        );

    if (
        !navigator.clipboard ||
        !window.ClipboardItem
    ) {

        alert(
            "Este navegador no permite copiar imágenes directamente. Podés usar Descargar imagen."
        );

        return;
    }

    resultado.classList.add(
        "modo-descarga"
    );

    const restaurarMargenesExportacion =
        prepararResultadoParaExportar(
            resultado
        );

    const blobPromesa =
        new Promise(
            (
                resolve,
                reject
            ) => {

                requestAnimationFrame(() => {

                    html2canvas(
                        resultado,
                        {
                            useCORS: true,
                            allowTaint: false,
                            backgroundColor:
                                "#ffffff",
                            scale: 2,

                            ignoreElements:
                                elemento => {

                                    return (
                                        elemento.classList &&
                                        elemento.classList.contains(
                                            "no-descargar"
                                        )
                                    );
                                }
                        }
                    )
                    .then(canvas => {

                        limpiarBordeInferiorExportacion(canvas);
                        const canvasAjustado = ajustarBordeDerechoExportacion(canvas);

                        canvasAjustado.toBlob(
                            blob => {

                                if (blob) {
                                    resolve(blob);
                                } else {
                                    reject(
                                        new Error(
                                            "No se pudo generar la imagen."
                                        )
                                    );
                                }

                            },
                            "image/png"
                        );
                    })
                    .catch(reject);

                });
            }
        );

    const item =
        new ClipboardItem({
            "image/png":
                blobPromesa
        });

    navigator.clipboard
        .write([item])

        .then(() => {

            alert(
                "Imagen copiada. Ya podés pegarla donde quieras."
            );
        })

        .catch(error => {

            console.error(error);

            alert(
                "No se pudo copiar la imagen en este navegador. Podés usar Descargar imagen."
            );
        })

        .finally(() => {

            resultado.classList.remove(
                "modo-descarga"
            );

            restaurarMargenesExportacion();
        });
}


// V1.4 EXPERIMENTAL — selección múltiple de renglones de escritura.
let renglonesNegrosSeleccionados = new Set();
function seleccionarRenglonNegro(renglon) {
    if (!renglon || !renglon.isConnected) return;
    if (renglonesNegrosSeleccionados.has(renglon)) {
        renglon.classList.remove('renglon-seleccionado');
        renglonesNegrosSeleccionados.delete(renglon);
    } else {
        renglon.classList.add('renglon-seleccionado');
        renglonesNegrosSeleccionados.add(renglon);
    }
}
function alternarSobreRenglonVerde() {
    const all = [...renglonesNegrosSeleccionados].filter(r => r.isConnected && r.closest('#resultado'));
    if (!all.length) { alert('Primero seleccioná uno o todos los renglones negros.'); return; }
    const activar = !all.every(r => r.classList.contains('sobre-renglon-verde'));
    all.forEach(r => r.classList.toggle('sobre-renglon-verde', activar));
}
document.addEventListener('click', function(e) {
    const r = e.target.closest && e.target.closest('#resultado .renglon-escritura');
    if (r) seleccionarRenglonNegro(r);
});

// V1.4.1 EXPERIMENTAL: selección múltiple de cuadros y alineación por bloque.
const cuadrosImagenSeleccionados = new Set();
function seleccionarCuadroImagenDocente(cuadro) {
    if (!cuadro || !cuadro.isConnected) return;
    const activo = !cuadrosImagenSeleccionados.has(cuadro);
    cuadro.classList.toggle('ge-image-selected-teacher', activo);
    if (activo) cuadrosImagenSeleccionados.add(cuadro);
    else cuadrosImagenSeleccionados.delete(cuadro);
}
function alinearCuadroImagenDocente(posicion) {
    const seleccionados = [...cuadrosImagenSeleccionados].filter(c => c.isConnected && c.closest('#resultado'));
    if (!seleccionados.length) {
        alert('Primero seleccioná los cuadros de imagen que querés alinear en Canva Docente.');
        return;
    }
    // Cada línea se procesa por separado: sus cuadros elegidos se mueven juntos.
    const porLinea = new Map();
    seleccionados.forEach(c => {
        const linea = c.closest('.contenedor-linea');
        if (!linea) return;
        if (!porLinea.has(linea)) porLinea.set(linea, []);
        porLinea.get(linea).push(c);
    });
    porLinea.forEach((elegidos, linea) => {
        const todos = [...linea.querySelectorAll('.ge-image-slot')];
        // La línea debe ocupar el ancho disponible; max-content impedía desplazar cuadros.
        linea.style.width = '100%';
        // Si todos los elementos de la línea son cuadros seleccionados, se alinean
        // como un solo bloque, sin cambiar las posiciones relativas entre ellos.
        const soloCuadros = [...linea.children].every(el => el.classList.contains('ge-image-slot'));
        if (soloCuadros && todos.every(c => elegidos.includes(c))) {
            linea.style.justifyContent = posicion === 'izquierda' ? 'flex-start' : posicion === 'centro' ? 'center' : 'flex-end';
            todos.forEach(c => { c.style.marginLeft = ''; c.style.marginRight = ''; c.dataset.alineacion = posicion; });
        } else {
            // Selección parcial: solo se desplazan los cuadros elegidos; no se
            // cambia la alineación de otros elementos de la misma línea.
            elegidos.forEach(c => {
                c.style.marginLeft = posicion === 'centro' || posicion === 'derecha' ? 'auto' : '0px';
                c.style.marginRight = posicion === 'centro' || posicion === 'izquierda' ? 'auto' : '0px';
                c.dataset.alineacion = posicion;
            });
        }
    });
}
document.addEventListener('click', e => {
    const cuadro = e.target.closest?.('#resultado .ge-image-slot');
    if (cuadro) seleccionarCuadroImagenDocente(cuadro);
});


