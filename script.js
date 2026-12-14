/* =====================================================
   CYBER CHALLENGE - Script completo
   Incluye: Módulos + Retos variados + Mini-juego de Memoria
===================================================== */

// ===================== DATOS DE LOS MÓDULOS =====================
const modulos = [
    {
        id: 1,
        titulo: "Malware y Virus",
        icono: "fas fa-bug",
        resumen: "Programas maliciosos que dañan tu dispositivo.",
        contenido: `
            <h2><i class="fas fa-bug"></i> Malware y Virus</h2>
            <p>El <strong>malware</strong> es cualquier software creado para hacer daño. Un virus es un tipo de malware que se copia a sí mismo.</p>
            <h3>¿Qué puede hacer el malware?</h3>
            <ul>
                <li>Robar contraseñas y datos personales</li>
                <li>Ralentizar o dañar tu dispositivo</li>
                <li>Mostrar anuncios molestos</li>
                <li>Espiar lo que haces</li>
            </ul>
            <h3>Ejemplo real</h3>
            <div class="ejemplo-caja">
                Un estudiante descarga un "juego gratis" de una página desconocida. 
                Al abrirlo, el virus se instala y empieza a enviar mensajes a todos sus contactos.
            </div>
            <h3>Cómo protegerte</h3>
            <ul>
                <li>No descargues programas de páginas desconocidas</li>
                <li>Mantén tu antivirus actualizado</li>
                <li>No abras archivos adjuntos sospechosos</li>
            </ul>
        `
    },
    {
        id: 2,
        titulo: "Phishing y Páginas Falsas",
        icono: "fas fa-fish",
        resumen: "Engaños que intentan robar tus datos.",
        contenido: `
            <h2><i class="fas fa-fish"></i> Phishing y Páginas Falsas</h2>
            <p>El <strong>phishing</strong> es cuando alguien se hace pasar por una empresa o persona de confianza para robarte información.</p>
            <h3>Señales de alerta</h3>
            <ul>
                <li>Mensajes urgentes: "¡Tu cuenta será bloqueada!"</li>
                <li>Enlaces raros o con errores de ortografía</li>
                <li>Piden contraseña o códigos</li>
                <li>El remitente no es el oficial</li>
            </ul>
            <h3>Ejemplo real</h3>
            <div class="ejemplo-caja">
                Recibes un mensaje de "WhatsApp Support": "Tu cuenta será eliminada. 
                Verifica aquí: whatsapp-seguridad.com". Ese enlace es falso.
            </div>
            <h3>Cómo protegerte</h3>
            <ul>
                <li>Nunca hagas clic en enlaces sospechosos</li>
                <li>Revisa siempre la dirección web (URL)</li>
                <li>Si duda, entra directamente a la app oficial</li>
            </ul>
        `
    },
    {
        id: 3,
        titulo: "Ransomware",
        icono: "fas fa-lock",
        resumen: "Secuestra tus archivos y pide dinero.",
        contenido: `
            <h2><i class="fas fa-lock"></i> Ransomware</h2>
            <p>El <strong>ransomware</strong> bloquea tus archivos y te pide dinero (rescate) para recuperarlos.</p>
            <h3>¿Cómo entra?</h3>
            <ul>
                <li>Archivos adjuntos en correos</li>
                <li>Descargas de páginas no confiables</li>
                <li>Enlaces maliciosos</li>
            </ul>
            <h3>Ejemplo real</h3>
            <div class="ejemplo-caja">
                Una persona abre un archivo llamado "factura.pdf.exe". 
                De repente todos sus documentos se encriptan y aparece un mensaje pidiendo dinero en bitcoins.
            </div>
            <h3>Cómo protegerte</h3>
            <ul>
                <li>Haz copias de seguridad de tus archivos importantes</li>
                <li>No abras archivos de desconocidos</li>
                <li>Mantén tu sistema actualizado</li>
            </ul>
        `
    },
    {
        id: 4,
        titulo: "Adware y Spyware",
        icono: "fas fa-eye",
        resumen: "Programas que te espían o muestran anuncios.",
        contenido: `
            <h2><i class="fas fa-eye"></i> Adware y Spyware</h2>
            <p><strong>Adware</strong>: muestra anuncios constantemente.<br>
            <strong>Spyware</strong>: te espía en secreto.</p>
            <h3>Señales</h3>
            <ul>
                <li>Aparecen anuncios aunque no estés en internet</li>
                <li>El navegador se vuelve muy lento</li>
                <li>Aparecen barras de herramientas que no instalaste</li>
            </ul>
            <h3>Cómo protegerte</h3>
            <ul>
                <li>Lee bien qué aceptas al instalar programas</li>
                <li>Descarga solo de tiendas oficiales</li>
                <li>Revisa los permisos que piden las apps</li>
            </ul>
        `
    },
    {
        id: 5,
        titulo: "Enlaces y Descargas Inseguras",
        icono: "fas fa-link",
        resumen: "No todo lo que brilla es seguro de descargar.",
        contenido: `
            <h2><i class="fas fa-link"></i> Enlaces y Descargas Inseguras</h2>
            <p>Muchos virus entran por enlaces o archivos que descargamos sin pensar.</p>
            <h3>Señales de peligro</h3>
            <ul>
                <li>Enlaces acortados de desconocidos</li>
                <li>Archivos con doble extensión: foto.jpg.exe</li>
                <li>Páginas que te obligan a "actualizar Flash"</li>
                <li>Ofertas demasiado buenas para ser verdad</li>
            </ul>
            <div class="ejemplo-caja">
                Si algo es gratis y te lo ofrecen de forma rara… probablemente NO sea gratis.
            </div>
        `
    },
    {
        id: 6,
        titulo: "Contraseñas Seguras",
        icono: "fas fa-key",
        resumen: "Tu primera línea de defensa digital.",
        contenido: `
            <h2><i class="fas fa-key"></i> Contraseñas Seguras</h2>
            <p>Una contraseña débil es como dejar la llave de tu casa debajo del felpudo.</p>
            <h3>Características de una buena contraseña</h3>
            <ul>
                <li>Mínimo 12 caracteres</li>
                <li>Mayúsculas + minúsculas + números + símbolos</li>
                <li>No uses datos personales</li>
                <li>Diferente para cada cuenta importante</li>
            </ul>
            <div class="ejemplo-caja">
                ❌ Malas: 123456, juan2009<br>
                ✅ Buenas: Gato$Azul#2024!, M3j0r_C0ntr4s3ña
            </div>
            <p>Activa siempre la <strong>verificación en dos pasos</strong>.</p>
        `
    },
    {
        id: 7,
        titulo: "Protección de Cuentas y Datos",
        icono: "fas fa-user-lock",
        resumen: "Cuida tu información personal en redes y apps.",
        contenido: `
            <h2><i class="fas fa-user-lock"></i> Protección de Cuentas y Datos</h2>
            <h3>Datos que NO debes compartir públicamente</h3>
            <ul>
                <li>Número de cédula</li>
                <li>Dirección de tu casa</li>
                <li>Número de teléfono completo</li>
                <li>Fotos de documentos</li>
                <li>Ubicación en tiempo real siempre</li>
            </ul>
            <h3>Buenas prácticas</h3>
            <ul>
                <li>Revisa la configuración de privacidad</li>
                <li>No aceptes solicitudes de desconocidos</li>
                <li>Cierra sesión en computadoras compartidas</li>
                <li>Piensa antes de publicar</li>
            </ul>
        `
    },
    {
        id: 8,
        titulo: "Estafas Digitales",
        icono: "fas fa-exclamation-triangle",
        resumen: "Falsas ofertas de recargas, diamantes y monedas.",
        contenido: `
            <h2><i class="fas fa-exclamation-triangle"></i> Estafas Digitales</h2>
            <p>Muy comunes entre jóvenes: generadores de diamantes, Robux, Free Fire, recargas "gratis".</p>
            <h3>Estafas típicas</h3>
            <ul>
                <li>"Generador de diamantes Free Fire / Roblox"</li>
                <li>"Recarga el doble de saldo"</li>
                <li>"Gana dinero solo por registrarte"</li>
            </ul>
            <div class="ejemplo-caja">
                • Que ingreses tu usuario y contraseña<br>
                • Que descargues una APK desconocida<br>
                • Que envíes dinero primero "para verificar"
            </div>
            <p><strong>Nadie regala diamantes ni dinero fácil.</strong></p>
        `
    }
];

// ===================== POOL DE RETOS =====================
const poolRetos = [
    {
        id: "m1", tipo: "multiple", titulo: "Mensaje sospechoso de WhatsApp",
        descripcion: "Recibes: «Tu cuenta de WhatsApp será eliminada en 24 horas. Verifica aquí: whatsapp-verificar.com». ¿Qué haces?",
        opciones: [
            { texto: "Hago clic en el enlace y verifico mi cuenta", correcta: false },
            { texto: "Ignoro el mensaje y no hago clic en ningún enlace", correcta: true },
            { texto: "Respondo preguntando más información", correcta: false },
            { texto: "Reenvío el mensaje a mis amigos", correcta: false }
        ],
        explicacionCorrecta: "¡Correcto! Es phishing. WhatsApp nunca pide verificar así.",
        explicacionIncorrecta: "Este mensaje es falso. Nunca hagas clic en enlaces sospechosos."
    },
    {
        id: "m2", tipo: "multiple", titulo: "¿Cuál enlace es el más seguro?",
        descripcion: "Quieres entrar a Instagram. ¿Cuál enlace es el más seguro?",
        opciones: [
            { texto: "https://www.instagram.com", correcta: true },
            { texto: "https://instagram-login.seguridad.com", correcta: false },
            { texto: "http://instagrarn.com/login", correcta: false },
            { texto: "https://bit.ly/insta-gratis", correcta: false }
        ],
        explicacionCorrecta: "¡Bien! Solo la dirección oficial es segura.",
        explicacionIncorrecta: "Solo https://www.instagram.com es la oficial."
    },
    {
        id: "m3", tipo: "multiple", titulo: "Estafa de diamantes",
        descripcion: "Un compañero te pasa un «generador de diamantes ilimitados para Free Fire». ¿Qué haces?",
        opciones: [
            { texto: "Probarlo, total es gratis", correcta: false },
            { texto: "Ingresar mi usuario y contraseña", correcta: false },
            { texto: "No entrar y avisarle que es una estafa", correcta: true },
            { texto: "Descargar la app que recomienda", correcta: false }
        ],
        explicacionCorrecta: "¡Excelente! Esos generadores casi siempre son estafas.",
        explicacionIncorrecta: "Son estafas. Pueden robar tu cuenta o instalar virus."
    },
    {
        id: "m4", tipo: "multiple", titulo: "Contraseña segura",
        descripcion: "¿Cuál de estas contraseñas es la más segura?",
        opciones: [
            { texto: "juan2009", correcta: false },
            { texto: "12345678", correcta: false },
            { texto: "MiGato$Azul#2024", correcta: true },
            { texto: "doloresucre", correcta: false }
        ],
        explicacionCorrecta: "¡Correcto! Combina mayúsculas, minúsculas, números y símbolos.",
        explicacionIncorrecta: "Las mejores combinan letras, números y símbolos."
    },
    {
        id: "c1", tipo: "clasificar", titulo: "Clasifica la situación",
        descripcion: "Una app de linterna te pide permiso para contactos, micrófono y ubicación.",
        respuestaCorrecta: "peligroso",
        explicacionCorrecta: "¡Correcto! Una linterna no necesita esos permisos.",
        explicacionIncorrecta: "Es peligrosa. Las apps solo deben pedir lo necesario."
    },
    {
        id: "c2", tipo: "clasificar", titulo: "Clasifica la situación",
        descripcion: "Descargas una aplicación solo desde Google Play Store o App Store.",
        respuestaCorrecta: "seguro",
        explicacionCorrecta: "¡Bien! Las tiendas oficiales son mucho más seguras.",
        explicacionIncorrecta: "Esta acción es segura."
    },
    {
        id: "c3", tipo: "clasificar", titulo: "Clasifica la situación",
        descripcion: "Te llega un archivo llamado «tarea_final.pdf.exe» por correo.",
        respuestaCorrecta: "peligroso",
        explicacionCorrecta: "¡Exacto! La doble extensión es típica de virus.",
        explicacionIncorrecta: "Es peligroso. La verdadera extensión es .exe."
    },
    {
        id: "u1", tipo: "unir", titulo: "Une cada concepto con su definición",
        descripcion: "Haz clic en un concepto y luego en su definición correcta.",
        pares: [
            { termino: "Phishing", definicion: "Engaño que se hace pasar por alguien de confianza" },
            { termino: "Ransomware", definicion: "Malware que bloquea archivos y pide dinero" },
            { termino: "Spyware", definicion: "Programa que te espía en secreto" },
            { termino: "Malware", definicion: "Cualquier software creado para hacer daño" }
        ],
        explicacionCorrecta: "¡Excelente! Has relacionado correctamente los conceptos.",
        explicacionIncorrecta: "Revisa las definiciones e inténtalo de nuevo."
    },
    {
        id: "p1", tipo: "completar", titulo: "Completa la palabra",
        descripcion: "El software malicioso que se copia a sí mismo se llama ________.",
        respuesta: "virus",
        acepta: ["virus", "Virus", "VIRUS"],
        explicacionCorrecta: "¡Correcto! Un virus se replica solo.",
        explicacionIncorrecta: "La respuesta correcta es «virus»."
    },
    {
        id: "e1", tipo: "encontrar", titulo: "Encuentra los elementos peligrosos",
        descripcion: "Haz clic sobre las partes sospechosas de este mensaje:",
        texto: "Hola, soy el soporte de WhatsApp. Tu cuenta será eliminada. Verifica aquí: whatsapp-seguridad.com e ingresa tu contraseña.",
        peligros: ["soporte de WhatsApp", "whatsapp-seguridad.com", "ingresa tu contraseña"],
        explicacionCorrecta: "¡Excelente ojo! Detectaste las partes típicas de phishing.",
        explicacionIncorrecta: "Debías marcar la identidad falsa, el enlace y el pedido de contraseña."
    }
];

// ===================== ESTADO GENERAL =====================
let progreso = {
    puntos: 0,
    modulosCompletados: [],
    retosCompletados: [],
    retoActual: 0
};

let retos = [];
let respuestaDada = false;
let matchingSeleccionado = null;
let peligrosEncontrados = [];

// ===================== INICIALIZACIÓN =====================
document.addEventListener("DOMContentLoaded", () => {
    cargarProgreso();
    seleccionarRetosAleatorios();
    generarModulos();
    mostrarReto(progreso.retoActual);
    actualizarInterfaz();

    document.getElementById("menuToggle").addEventListener("click", () => {
        document.querySelector(".nav-links").classList.toggle("activo");
    });
});

function seleccionarRetosAleatorios() {
    const mezclados = [...poolRetos].sort(() => Math.random() - 0.5);
    retos = mezclados.slice(0, 10);
}

// ===================== MÓDULOS =====================
function generarModulos() {
    const grid = document.getElementById("gridModulos");
    grid.innerHTML = "";

    modulos.forEach((mod, index) => {
        const completado = progreso.modulosCompletados.includes(mod.id);
        const desbloqueado = index < 3 || progreso.modulosCompletados.length >= index - 1;

        const tarjeta = document.createElement("div");
        tarjeta.className = `tarjeta-modulo ${desbloqueado ? "" : "bloqueado"}`;

        let estadoTexto = completado ? "Completado" : (desbloqueado ? "Disponible" : "Bloqueado");
        let estadoClase = completado ? "completado" : (desbloqueado ? "disponible" : "bloqueado");

        tarjeta.innerHTML = `
            <span class="estado ${estadoClase}">${estadoTexto}</span>
            <div class="icono"><i class="${mod.icono}"></i></div>
            <h3>${mod.titulo}</h3>
            <p>${mod.resumen}</p>
        `;

        if (desbloqueado) {
            tarjeta.onclick = () => abrirModulo(mod);
        }

        grid.appendChild(tarjeta);
    });
}

function abrirModulo(modulo) {
    document.getElementById("contenidoModal").innerHTML = modulo.contenido + `
        <br>
        <button class="btn-principal" onclick="completarModulo(${modulo.id})">
            <i class="fas fa-check"></i> Marcar como completado
        </button>
    `;
    document.getElementById("modalModulo").style.display = "block";
}

function completarModulo(id) {
    if (!progreso.modulosCompletados.includes(id)) {
        progreso.modulosCompletados.push(id);
        progreso.puntos += 50;
        guardarProgreso();
        actualizarInterfaz();
        generarModulos();
    }
    cerrarModal();
}

function cerrarModal() {
    document.getElementById("modalModulo").style.display = "none";
}

window.onclick = function(e) {
    if (e.target.id === "modalModulo") cerrarModal();
    if (e.target.id === "modalJuego") cerrarMiniJuego();
};

// ===================== RETOS =====================
function mostrarReto(indice) {
    if (indice < 0 || indice >= retos.length) return;

    const contenedor = document.getElementById("contenedorReto");
    const reto = retos[indice];
    respuestaDada = progreso.retosCompletados.includes(reto.id);
    matchingSeleccionado = null;
    peligrosEncontrados = [];

    contenedor.innerHTML = `
        <span class="tipo-reto">${nombreTipo(reto.tipo)}</span>
        <h3 class="reto-titulo">Reto ${indice + 1}: ${reto.titulo}</h3>
        <p class="reto-descripcion">${reto.descripcion}</p>
        <div id="contenidoActividad"></div>
        <div id="explicacionReto"></div>
    `;

    const contAct = document.getElementById("contenidoActividad");

    if (reto.tipo === "multiple") renderMultiple(reto, contAct);
    else if (reto.tipo === "clasificar") renderClasificar(reto, contAct);
    else if (reto.tipo === "unir") renderUnir(reto, contAct);
    else if (reto.tipo === "completar") renderCompletar(reto, contAct);
    else if (reto.tipo === "encontrar") renderEncontrar(reto, contAct);

    document.getElementById("numeroReto").textContent = `Reto ${indice + 1} de ${retos.length}`;
    document.getElementById("btnAnterior").disabled = indice === 0;
    document.getElementById("btnSiguiente").disabled = indice === retos.length - 1;

    if (respuestaDada) {
        document.getElementById("explicacionReto").innerHTML = `
            <div class="explicacion correcta">
                <h4><i class="fas fa-check-circle"></i> Reto ya completado</h4>
                <p>${reto.explicacionCorrecta}</p>
            </div>
        `;
    }
}

function nombreTipo(tipo) {
    const nombres = {
        multiple: "Opción múltiple",
        clasificar: "Clasificación",
        unir: "Unir conceptos",
        completar: "Completar",
        encontrar: "Encontrar peligros"
    };
    return nombres[tipo] || tipo;
}

// ----- Renderizadores -----
function renderMultiple(reto, cont) {
    let html = "";
    reto.opciones.forEach((op, i) => {
        html += `
            <button class="btn-opcion" onclick="responderMultiple(${i})" id="opcion${i}" ${respuestaDada ? "disabled" : ""}>
                ${op.texto}
            </button>
        `;
    });
    cont.innerHTML = html;
}

function renderClasificar(reto, cont) {
    cont.innerHTML = `
        <div class="botones-clasificar">
            <button class="btn-seguro" onclick="responderClasificar('seguro')" ${respuestaDada ? "disabled" : ""}>
                <i class="fas fa-shield-alt"></i> Seguro
            </button>
            <button class="btn-peligroso" onclick="responderClasificar('peligroso')" ${respuestaDada ? "disabled" : ""}>
                <i class="fas fa-exclamation-triangle"></i> Peligroso
            </button>
        </div>
    `;
}

function renderUnir(reto, cont) {
    const definiciones = reto.pares.map(p => p.definicion).sort(() => Math.random() - 0.5);
    let html = `<div class="matching-container"><div class="columna-matching"><h4>Conceptos</h4>`;
    
    reto.pares.forEach((p, i) => {
        html += `<div class="item-match" data-lado="termino" data-index="${i}" onclick="seleccionarMatch(this)">${p.termino}</div>`;
    });
    
    html += `</div><div class="columna-matching"><h4>Definiciones</h4>`;
    definiciones.forEach(def => {
        html += `<div class="item-match" data-lado="definicion" data-texto="${def}" onclick="seleccionarMatch(this)">${def}</div>`;
    });
    
    html += `</div></div>
        <button class="btn-verificar" onclick="verificarUnir()" style="margin-top:20px;" ${respuestaDada ? "disabled" : ""}>
            Verificar parejas
        </button>`;
    cont.innerHTML = html;
}

function renderCompletar(reto, cont) {
    cont.innerHTML = `
        <div class="completar-container">
            <input type="text" id="respuestaCompletar" placeholder="Escribe tu respuesta..." ${respuestaDada ? "disabled" : ""}>
            <br>
            <button class="btn-verificar" onclick="responderCompletar()" ${respuestaDada ? "disabled" : ""}>
                Verificar
            </button>
        </div>
    `;
}

function renderEncontrar(reto, cont) {
    let textoHTML = reto.texto;
    reto.peligros.forEach((p, i) => {
        textoHTML = textoHTML.replace(p, `<span class="sospechoso" data-peligro="${i}" onclick="marcarPeligro(this)">${p}</span>`);
    });

    cont.innerHTML = `
        <div class="texto-clickable">${textoHTML}</div>
        <p style="margin-top:15px; color:var(--gris); font-size:0.9rem;">
            Haz clic en las partes peligrosas (${reto.peligros.length} en total)
        </p>
        <button class="btn-verificar" onclick="verificarEncontrar()" style="margin-top:15px;" ${respuestaDada ? "disabled" : ""}>
            Verificar
        </button>
    `;
}

// ----- Respuestas -----
function responderMultiple(i) {
    if (respuestaDada) return;
    const reto = retos[progreso.retoActual];
    const opcion = reto.opciones[i];

    document.querySelectorAll(".btn-opcion").forEach(b => b.disabled = true);
    reto.opciones.forEach((op, idx) => {
        if (op.correcta) document.getElementById(`opcion${idx}`).classList.add("correcta");
    });
    if (!opcion.correcta) document.getElementById(`opcion${i}`).classList.add("incorrecta");

    mostrarResultado(opcion.correcta, reto);
}

function responderClasificar(eleccion) {
    if (respuestaDada) return;
    const reto = retos[progreso.retoActual];
    document.querySelectorAll(".btn-seguro, .btn-peligroso").forEach(b => b.disabled = true);
    mostrarResultado(eleccion === reto.respuestaCorrecta, reto);
}

function seleccionarMatch(el) {
    if (respuestaDada || el.classList.contains("correcto")) return;

    if (!matchingSeleccionado) {
        matchingSeleccionado = el;
        el.classList.add("seleccionado");
    } else {
        if (matchingSeleccionado === el) {
            el.classList.remove("seleccionado");
            matchingSeleccionado = null;
            return;
        }

        const lado1 = matchingSeleccionado.dataset.lado;
        const lado2 = el.dataset.lado;

        if (lado1 !== lado2) {
            const terminoEl = lado1 === "termino" ? matchingSeleccionado : el;
            const defEl = lado1 === "definicion" ? matchingSeleccionado : el;
            const index = parseInt(terminoEl.dataset.index);
            const reto = retos[progreso.retoActual];

            if (defEl.dataset.texto === reto.pares[index].definicion) {
                terminoEl.classList.add("correcto");
                defEl.classList.add("correcto");
            } else {
                defEl.style.borderColor = "var(--rojo)";
                setTimeout(() => defEl.style.borderColor = "", 500);
            }
            matchingSeleccionado.classList.remove("seleccionado");
            matchingSeleccionado = null;
        } else {
            matchingSeleccionado.classList.remove("seleccionado");
            el.classList.add("seleccionado");
            matchingSeleccionado = el;
        }
    }
}

function verificarUnir() {
    if (respuestaDada) return;
    const reto = retos[progreso.retoActual];
    const correctos = document.querySelectorAll(".item-match.correcto").length / 2;
    mostrarResultado(correctos === reto.pares.length, reto);
}

function responderCompletar() {
    if (respuestaDada) return;
    const reto = retos[progreso.retoActual];
    const valor = document.getElementById("respuestaCompletar").value.trim().toLowerCase();
    document.getElementById("respuestaCompletar").disabled = true;
    mostrarResultado(reto.acepta.some(a => a.toLowerCase() === valor), reto);
}

function marcarPeligro(span) {
    if (respuestaDada || span.classList.contains("encontrado")) return;
    span.classList.add("encontrado");
    peligrosEncontrados.push(span.dataset.peligro);
}

function verificarEncontrar() {
    if (respuestaDada) return;
    const reto = retos[progreso.retoActual];
    mostrarResultado(peligrosEncontrados.length === reto.peligros.length, reto);
}

function mostrarResultado(correcto, reto) {
    respuestaDada = true;
    const cont = document.getElementById("explicacionReto");

    if (correcto) {
        cont.innerHTML = `
            <div class="explicacion correcta">
                <h4><i class="fas fa-check-circle"></i> ¡Correcto! +30 puntos</h4>
                <p>${reto.explicacionCorrecta}</p>
            </div>
        `;
        if (!progreso.retosCompletados.includes(reto.id)) {
            progreso.retosCompletados.push(reto.id);
            progreso.puntos += 30;
        }
    } else {
        cont.innerHTML = `
            <div class="explicacion incorrecta">
                <h4><i class="fas fa-times-circle"></i> Incorrecto</h4>
                <p>${reto.explicacionIncorrecta}</p>
            </div>
        `;
        if (!progreso.retosCompletados.includes(reto.id)) {
            progreso.retosCompletados.push(reto.id);
            progreso.puntos += 10;
        }
    }

    guardarProgreso();
    actualizarInterfaz();
}

function retoAnterior() {
    if (progreso.retoActual > 0) {
        progreso.retoActual--;
        mostrarReto(progreso.retoActual);
        guardarProgreso();
    }
}

function retoSiguiente() {
    if (progreso.retoActual < retos.length - 1) {
        progreso.retoActual++;
        mostrarReto(progreso.retoActual);
        guardarProgreso();
    }
}

// ===================== PROGRESO =====================
function guardarProgreso() {
    localStorage.setItem("cyberChallengeProgreso", JSON.stringify(progreso));
}

function cargarProgreso() {
    const guardado = localStorage.getItem("cyberChallengeProgreso");
    if (guardado) progreso = JSON.parse(guardado);
}

function actualizarInterfaz() {
    document.getElementById("puntosTotales").textContent = progreso.puntos;
    document.getElementById("puntosProgreso").textContent = progreso.puntos;
    document.getElementById("retosCompletados").textContent = progreso.retosCompletados.length;
    document.getElementById("retosProgreso").textContent = progreso.retosCompletados.length;
    document.getElementById("modulosCompletados").textContent = progreso.modulosCompletados.length;

    const totalItems = modulos.length + 10;
    const completados = progreso.modulosCompletados.length + progreso.retosCompletados.length;
    const porcentaje = Math.round((completados / totalItems) * 100);

    document.getElementById("barraProgreso").style.width = porcentaje + "%";
    document.getElementById("porcentajeProgreso").textContent = porcentaje + "% completado";

    let nivel = "Novato";
    if (porcentaje >= 90) nivel = "Cyber Maestro";
    else if (porcentaje >= 70) nivel = "Cyber Guardián";
    else if (porcentaje >= 50) nivel = "Ciberdefensor";
    else if (porcentaje >= 25) nivel = "Aprendiz Digital";

    document.getElementById("badgeNivel").textContent = nivel;
    document.getElementById("certificado").style.display = porcentaje >= 70 ? "block" : "none";
}

function reiniciarProgreso() {
    if (confirm("¿Estás seguro de que quieres reiniciar todo tu progreso?")) {
        progreso = { puntos: 0, modulosCompletados: [], retosCompletados: [], retoActual: 0 };
        localStorage.removeItem("cyberChallengeProgreso");
        seleccionarRetosAleatorios();
        generarModulos();
        mostrarReto(0);
        actualizarInterfaz();
    }
}

function iniciarEntrenamiento() {
    document.getElementById("modulos").scrollIntoView({ behavior: "smooth" });
}

// ===================== MINI-JUEGO: PAREJAS CIBERNÉTICAS =====================
const parejas = [
    { id: 1, texto: "🦠 Virus", pareja: "Se copia a sí mismo" },
    { id: 2, texto: "Se copia a sí mismo", pareja: "🦠 Virus" },
    { id: 3, texto: "🎣 Phishing", pareja: "Engaño para robar datos" },
    { id: 4, texto: "Engaño para robar datos", pareja: "🎣 Phishing" },
    { id: 5, texto: "🔒 Ransomware", pareja: "Pide dinero por archivos" },
    { id: 6, texto: "Pide dinero por archivos", pareja: "🔒 Ransomware" },
    { id: 7, texto: "👁️ Spyware", pareja: "Te espía en secreto" },
    { id: 8, texto: "Te espía en secreto", pareja: "👁️ Spyware" },
    { id: 9, texto: "💣 Malware", pareja: "Software que hace daño" },
    { id: 10, texto: "Software que hace daño", pareja: "💣 Malware" },
    { id: 11, texto: "🔑 Contraseña fuerte", pareja: "Mayúsculas + números + símbolos" },
    { id: 12, texto: "Mayúsculas + números + símbolos", pareja: "🔑 Contraseña fuerte" }
];

let cartas = [];
let cartaVolteada = null;
let bloqueado = false;
let movimientos = 0;
let parejasEncontradas = 0;
let recordMemoria = localStorage.getItem("cyberChallengeMemoria") || 999;

function abrirMiniJuego() {
    document.getElementById("modalJuego").style.display = "block";
    document.getElementById("pantallaInicioJuego").style.display = "block";
    document.getElementById("pantallaJuego").style.display = "none";
    document.getElementById("pantallaFinalJuego").style.display = "none";
    document.getElementById("recordActual").textContent = recordMemoria === 999 ? "—" : recordMemoria;
}

function cerrarMiniJuego() {
    document.getElementById("modalJuego").style.display = "none";
}

function iniciarMiniJuego() {
    cartas = [...parejas].sort(() => Math.random() - 0.5);
    cartaVolteada = null;
    bloqueado = false;
    movimientos = 0;
    parejasEncontradas = 0;

    document.getElementById("pantallaInicioJuego").style.display = "none";
    document.getElementById("pantallaFinalJuego").style.display = "none";
    document.getElementById("pantallaJuego").style.display = "block";
    document.getElementById("movimientosJuego").textContent = "0";
    document.getElementById("parejasJuego").textContent = "0";

    const tablero = document.getElementById("tableroMemoria");
    tablero.innerHTML = "";

    cartas.forEach((carta, index) => {
        const div = document.createElement("div");
        div.className = "carta";
        div.dataset.index = index;
        div.innerHTML = `
            <div class="cara-atras"><i class="fas fa-shield-alt"></i></div>
            <div class="cara-frente">${carta.texto}</div>
        `;
        div.onclick = () => voltearCarta(div, index);
        tablero.appendChild(div);
    });
}

function voltearCarta(elemento, index) {
    if (bloqueado || elemento.classList.contains("volteada") || elemento.classList.contains("encontrada")) {
        return;
    }

    elemento.classList.add("volteada");

    if (cartaVolteada === null) {
        cartaVolteada = { elemento, index };
    } else {
        movimientos++;
        document.getElementById("movimientosJuego").textContent = movimientos;
        bloqueado = true;

        const carta1 = cartas[cartaVolteada.index];
        const carta2 = cartas[index];

        if (carta1.texto === carta2.pareja || carta2.texto === carta1.pareja) {
            setTimeout(() => {
                cartaVolteada.elemento.classList.add("encontrada");
                elemento.classList.add("encontrada");
                cartaVolteada.elemento.classList.remove("volteada");
                elemento.classList.remove("volteada");

                parejasEncontradas++;
                document.getElementById("parejasJuego").textContent = parejasEncontradas;

                cartaVolteada = null;
                bloqueado = false;

                if (parejasEncontradas === 6) {
                    setTimeout(terminarJuegoMemoria, 600);
                }
            }, 500);
        } else {
            setTimeout(() => {
                cartaVolteada.elemento.classList.remove("volteada");
                elemento.classList.remove("volteada");
                cartaVolteada = null;
                bloqueado = false;
            }, 900);
        }
    }
}

function terminarJuegoMemoria() {
    document.getElementById("pantallaJuego").style.display = "none";
    document.getElementById("pantallaFinalJuego").style.display = "block";
    document.getElementById("movimientosFinales").textContent = movimientos;

    let mensaje = "";
    let tip = "";

    if (movimientos <= 12) {
        mensaje = "¡Increíble memoria! Eres un experto.";
        tip = "Consejo: Mientras menos movimientos hagas, mejor controlas la información. ¡Igual pasa con tus contraseñas!";
    } else if (movimientos <= 18) {
        mensaje = "¡Muy bien! Tienes buena memoria.";
        tip = "Consejo: Recordar conceptos de seguridad te ayuda a detectar peligros más rápido.";
    } else {
        mensaje = "¡Lo lograste! Sigue practicando para mejorar.";
        tip = "Consejo: Repetir los conceptos varias veces ayuda a que se te queden grabados.";
    }

    document.getElementById("mensajeFinal").textContent = mensaje;
    document.getElementById("tipEducativo").innerHTML = `<strong>💡 Tip educativo:</strong><br>${tip}`;

    if (movimientos < recordMemoria) {
        recordMemoria = movimientos;
        localStorage.setItem("cyberChallengeMemoria", recordMemoria);
        document.getElementById("tituloFinal").textContent = "¡NUEVO RÉCORD!";
    } else {
        document.getElementById("tituloFinal").textContent = "¡Completaste el juego!";
    }

    // Dar puntos al progreso general
    progreso.puntos += 40;
    guardarProgreso();
    actualizarInterfaz();
}