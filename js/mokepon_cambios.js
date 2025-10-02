const sectionSeleccionarAtaqueOcultamiento = document.getElementById("seleccionar-ataque");
const sectionReiniciarOcultamiento = document.getElementById("reiniciar");
const botonMascotaJugador = document.getElementById("boton-mascota")
const botonReiniciar = document.getElementById("boton-reiniciar");

const sectionSeleccionarMascotaOcultamiento = document.getElementById("seleccionar-mascota");


//Con la siguiente linea mainupulamos el DOM, primero buscamos en HTML la etiqueta que contenga el id = "mascota-jugador" y una vez que lo tengamos seleccionado lo asignamos a una variable. Posteriormente con el metodo .innerHTML podemos modificar su valor dentro de la etiqueta SPAN (que es la que fue utilizada para ser dinámica)
const eleccionMascotaJugador = document.getElementById("mascota-jugador");

const spanMascotaEnemigo = document.getElementById('mascota-enemigo');
const sectionMensajes = document.getElementById("resultado");
const ataquesDelJugador = document.getElementById("ataques-del-Jugador");
const ataquesDelEnemigo = document.getElementById("ataques-del-enemigo");
const spanVidasJugador = document.getElementById("vidas-jugador");
const spanVidasEnemigo = document.getElementById("vidas-enemigo");
const contenedorTarjetas = document.getElementById('contenedorTarjetas')
const contenedorAtaques = document.getElementById('contenedorAtaques')

const sectionVerMapa = document.getElementById("ver-mapa");
const mapa = document.getElementById("mapa");

let jugadorId = null

let mascotaJugadorObjeto
let mascotaJugador
let botonFuego
let botonAgua
let botonTierra
let inputHipodoge
let inputCapipepo
let inputRatigueya
let inputLangostelvis
let inputPydos
let inputTucapalma
let opcionDeMokepones;
let mokepones = []
let ataqueJugador = []
let ataqueEnemigo = []
let ataquesMokeponEnemigo
let resultadoCombate = "";
let ataquesMokepon
let botones = [];
let indexAtaqueJugador;
let indexAtaqueEnemigo;
let victoriasJugador = 0
let victoriasEnemigo = 0
let vidasJugador = 3;
let vidasEnemigo = 3;

let lienzo = mapa.getContext("2d");
let intervalo
let mapaBackground = new Image()
mapaBackground.src = './assets/mokemap.png'

let alturaQueBuscamos
let anchoDelMapa = window.innerWidth - 20;
const anchoMaximoDelMapa = 350

if (anchoDelMapa > anchoMaximoDelMapa) {
    anchoDelMapa = anchoMaximoDelMapa - 20
}

alturaQueBuscamos = anchoDelMapa * 600 / 800

mapa.width = anchoDelMapa
mapa.height = alturaQueBuscamos


class Mokepon {
    constructor(nombre, foto, vida, fotoMapa, id = null) {
        this.id = id
        this.nombre = nombre;
        this.foto = foto;
        this.vida = vida;
        //No vamos a incluir la variable this.ataques en la parte del constructor, porque no se va a rellenar con los datos de abajo (let hipodoge = new Mokepon("Hipodoge", "./assets/mokepons_mokepon_hipodoge_attack.png", 5), utilizaremos el metodo .push() )
        this.ataques = []
        this.ancho = 40;
        this.alto = 40;
        this.x = aleatorio(0, mapa.width - this.ancho);
        this.y = aleatorio(0, mapa.height - this.alto);
        this.mapaFoto = new Image()
        this.mapaFoto.src = fotoMapa
        this.velocidadX = 0
        this.velocidadY= 0
    }
    pintarMokepon() {
        lienzo.drawImage(
            this.mapaFoto,
            this.x,
            this.y,
            this.ancho,
            this.alto
        )
    }
}

let hipodoge = new Mokepon("Hipodoge", "./assets/mokepons_mokepon_hipodoge_attack.png", 5, "./assets/hipodoge.png");
let capipepo = new Mokepon("Capipepo", './assets/mokepons_mokepon_capipepo_attack.png', 5, "./assets/capipepo.png");
let ratigueya = new Mokepon("Ratigueya", "./assets/mokepons_mokepon_ratigueya_attack.png", 5, "./assets/ratigueya.png");
let langostelvis = new Mokepon("Langostelvis", "./assets/mokepons_mokepon_langostelvis_attack.png", 5, "./assets/mokepons_mokepon_langostelvis_attack.png");
let pydos = new Mokepon("Pydos", "./assets/mokepons_mokepon_pydos_attack.png", 5, "./assets/mokepons_mokepon_pydos_attack.png");
let tucapalma = new Mokepon ("Tucapalma", "./assets/mokepons_mokepon_tucapalma_attack.png", 5, "./assets/mokepons_mokepon_tucapalma_attack.png");


const HIPODOGE_ATAQUES = [
    {nombre: "💧", id: "boton-agua"},
    {nombre: "💧", id: "boton-agua"},
    {nombre: "💧", id: "boton-agua"},
    {nombre: "🔥", id: "boton-fuego"},
    {nombre: "🌱", id: "boton-tierra"},
]


hipodoge.ataques.push(...HIPODOGE_ATAQUES)
//hipodogeEnemigo.ataques.push(...HIPODOGE_ATAQUES)

const CAPIPEPO_ATAQUES = [
    {nombre: "🌱", id: "boton-tierra"},
    {nombre: "🌱", id: "boton-tierra"},
    {nombre: "🌱", id: "boton-tierra"},
    {nombre: "💧", id: "boton-agua"},
    {nombre: "🔥", id: "boton-fuego"},
]

capipepo.ataques.push(...CAPIPEPO_ATAQUES)
//capipepoEnemigo.ataques.push(...CAPIPEPO_ATAQUES)

const RATIGUEYA_ATAQUES = [
    {nombre: "🔥", id: "boton-fuego"},
    {nombre: "🔥", id: "boton-fuego"},
    {nombre: "🔥", id: "boton-fuego"},
    {nombre: "💧", id: "boton-agua"},
    {nombre: "🌱", id: "boton-tierra"},

]

ratigueya.ataques.push(...RATIGUEYA_ATAQUES)
//ratigueyaEnemigo.ataques.push(...RATIGUEYA_ATAQUES)

const LANGOSTELVIS_ATAQUES = [
    {nombre: "🔥", id: "boton-fuego"},
    {nombre: "🔥", id: "boton-fuego"},
    {nombre: "🔥", id: "boton-fuego"},
    {nombre: "💧", id: "boton-agua"},
    {nombre: "🌱", id: "boton-tierra"},

]

langostelvis.ataques.push(...LANGOSTELVIS_ATAQUES)
//langostelvisEnemigo.ataques.push(...LANGOSTELVIS_ATAQUES)

const PYDOS_ATAQUES = [
    {nombre: "💧", id: "boton-agua"},
    {nombre: "💧", id: "boton-agua"},
    {nombre: "💧", id: "boton-agua"},
    {nombre: "🔥", id: "boton-fuego"},
    {nombre: "🌱", id: "boton-tierra"},
]

pydos.ataques.push(...PYDOS_ATAQUES)
//pydosEnemigo.ataques.push(...PYDOS_ATAQUES)

const TUCAPALMA_ATAQUES = [
    {nombre: "🌱", id: "boton-tierra"},
    {nombre: "🌱", id: "boton-tierra"},
    {nombre: "🌱", id: "boton-tierra"},
    {nombre: "💧", id: "boton-agua"},
    {nombre: "🔥", id: "boton-fuego"},
]

tucapalma.ataques.push(...TUCAPALMA_ATAQUES)
//tucapalmaEnemigo.ataques.push(...TUCAPALMA_ATAQUES)

mokepones.push(hipodoge,capipepo,ratigueya, langostelvis, pydos, tucapalma);


function iniciarJuego() {
    //ocultar seccion de seleccionar ataque.
    sectionSeleccionarAtaqueOcultamiento.style.display = "none";
    sectionVerMapa.style.display = "none";
    //Ocultar boton de reiniciar
    sectionReiniciarOcultamiento.style.display = "none";

    mokepones.forEach((mokepon) => {
        //implementar templates literarios = implementar html con alguna de nuestras variables para poder realizar un mix de html y js 
        opcionDeMokepones = `
        <input type="radio" name="mascota" id=${mokepon.nombre} />
        <label class="tarjeta-de-mokepon" for=${mokepon.nombre}>
            <p>${mokepon.nombre}</p>
            <img src=${mokepon.foto} ${mokepon.nombre}>
        </label>
        `
        contenedorTarjetas.innerHTML += opcionDeMokepones;
        
        inputHipodoge = document.getElementById("Hipodoge");
        inputCapipepo = document.getElementById("Capipepo");
        inputRatigueya = document.getElementById("Ratigueya");
        inputLangostelvis = document.getElementById("Langostelvis");
        inputPydos = document.getElementById("Pydos");
        inputTucapalma = document.getElementById("Tucapalma");
    })

    botonMascotaJugador.addEventListener("click", selecionarMascotaJugador);



    botonReiniciar.addEventListener("click", reiniciarJuego);
    unirseAlJuego()
}

function unirseAlJuego() {
    fetch("http://localhost:8080/unirse")
        .then(function (res) {
            if (res.ok) {
                res.text()
                    .then(function (respuesta) {
                        console.log(respuesta)
                        jugadorId = respuesta
                    })
            }
        })
}

function selecionarMascotaJugador() {

    //ocultamos la seccion de seleccionar mascota
    sectionSeleccionarMascotaOcultamiento.style.display = "none";

    if (inputHipodoge.checked) {
        // Una sola fuente de verdad: Nos referimos a cuando obtenemos propiedades de los objetos anteriormente declarados, y con ello nos evitamos estar realizando los cambios manuales a cada una de las partes: en este caso id por el nuevo cambio:
        //ejemplo: si Hipodoge evoluciona y ahora se llama Grandoge, unicamente realizamos el cambio en el objeto "inputHipodoge"
        eleccionMascotaJugador.innerHTML = inputHipodoge.id;
        mascotaJugador = inputHipodoge.id
        // seleccionarMascotaEnemigo()
    }
    else if (inputCapipepo.checked) {

        eleccionMascotaJugador.innerHTML = inputCapipepo.id;
        mascotaJugador = inputCapipepo.id
        
    }
    else if (inputRatigueya.checked) {
        eleccionMascotaJugador.innerHTML = inputRatigueya.id;
        mascotaJugador = inputRatigueya.id
    }
    else if (inputLangostelvis.checked) {
        eleccionMascotaJugador.innerHTML = inputLangostelvis.id;
        mascotaJugador = inputLangostelvis.id
    }
    else if (inputTucapalma.checked) {
        eleccionMascotaJugador.innerHTML = inputTucapalma.id;
        mascotaJugador = inputTucapalma.id
    }
    else if (inputPydos.checked) {
        eleccionMascotaJugador.innerHTML = inputPydos.id;
        mascotaJugador = inputPydos.id
    }
    
    else {
        alert("Por favor selecciona una mascota");
        reiniciarJuego();
    }

    seleccionarMokepon(mascotaJugador)

    extraerAtaques(mascotaJugador);
    sectionVerMapa.style.display = "flex";
    iniciarMapa()
  
}

function seleccionarMokepon(mascotaJugador) {
    fetch(`http://localhost:8080/mokepon/${jugadorId}`, {
        method: "post",
        headers: {
            "Content-Type": "application/json"
        }, 
        body: JSON.stringify({
            mokepon: mascotaJugador
        })
    })
}

function extraerAtaques(mascotaJugador) {
    let ataques
    for (let i = 0; i < mokepones.length; i++) {
        if (mascotaJugador === mokepones[i].nombre) {
            ataques = mokepones[i].ataques
        }
    }
    mostrarAtaques(ataques);
}

function mostrarAtaques(ataques) {
    ataques.forEach((ataque) => {
        ataquesMokepon = `
        <button id=${ataque.id} class="boton-de-ataque BAtaque">${ataque.nombre}</button>
        `
        contenedorAtaques.innerHTML += ataquesMokepon
    })
    botonFuego = document.getElementById("boton-fuego");
    botonAgua = document.getElementById("boton-agua");
    botonTierra = document.getElementById("boton-tierra");
    botones = document.querySelectorAll('.BAtaque')
}

function secuenciaAtaque() {
    botones.forEach((boton) => {
        boton.addEventListener('click', (e) => {
            if (e.target.textContent === "🔥") {
                ataqueJugador.push('Fuego')
                console.log(ataqueJugador)
                boton.style.background = '#112f58'
                boton.disabled = true;   
            } else if (e.target.textContent === "💧") {
                ataqueJugador.push('Agua')
                console.log(ataqueJugador)
                boton.style.background = '#112f58'
                boton.disabled = true; 
            } else {
                ataqueJugador.push('Tierra')
                console.log(ataqueJugador)
                boton.style.background = '#112f58'
                boton.disabled = true; 
            }
            ataqueAleatorioEnemigo ()
        })
    })
}

function aleatorio (min, max){
    return Math.floor(Math.random() * (max-min+1) + min)
}

function seleccionarMascotaEnemigo(enemigo) {
    //Para este caso la fuente de verdad es nuestro arreglo de mokepones, que al realizar en el navegador en la consola: mokepones, nos regresa 3 mokepones y al final el tamaño "length", el cual va a crecer de acuerdo con el arreglo mokepones, entonces si agregamos a mas personajes en el arreglo de forma manual, todas las funciones deberian tambien ser capaces de crecer sin tener que realizar el cambio de forma manual. Por lo tanto: al nosotros estar llamando aleatorio(1, mokepones.legth) nos aseguramos de que crezcan de igual forma. 
    let mascotaAleatoria = aleatorio(0,mokepones.length -1)
    //Entonces estamos guardando en "mascotaAleatoria" el resultado de la función "aleatorio" y con ello estamos buscando dentro de nuestro arreglo "mokepones" el numero que haya resultado de la funcion "aleatorio"
    // spanMascotaEnemigo.innerHTML = mokepones[mascotaAleatoria].nombre;
    // ataquesMokeponEnemigo = mokepones[mascotaAleatoria].ataques;
    spanMascotaEnemigo.innerHTML = enemigo.nombre
    ataquesMokeponEnemigo = enemigo.ataques
    secuenciaAtaque()
}

function ataqueAleatorioEnemigo (){
    //console.log('ataque enemigo', ataquesMokeponEnemigo)
    let attackAleatorio = aleatorio(0,ataquesMokeponEnemigo.length -1);

    if (attackAleatorio == 0 || attackAleatorio == 1) {
        ataqueEnemigo.push("Agua") 
    }
    else if (attackAleatorio == 3 || attackAleatorio == 4) {
        ataqueEnemigo.push("Fuego") 
    } else {
        ataqueEnemigo.push("Tierra") 
    }
    console.log(ataqueEnemigo);
    iniciarPelea()
}

function iniciarPelea() {
    if (ataqueJugador.length === 5) {
        combate()
    }
}

function textoCombate (resultado) {

    let nuevoAtaqueDelJugador = document.createElement("p");
    let nuevoAtaqueDelEnemigo = document.createElement("p");

    sectionMensajes.innerHTML = resultado;
    nuevoAtaqueDelJugador = indexAtaqueJugador;
    nuevoAtaqueDelEnemigo = indexAtaqueEnemigo;

    ataquesDelJugador.innerHTML = nuevoAtaqueDelJugador;
    ataquesDelEnemigo.innerHTML = nuevoAtaqueDelEnemigo;

}

function crearMensajeFinal (resultadoFinal) {

    //let parrafo = document.createElement("p");
    sectionMensajes.innerHTML = resultadoFinal;
    // sectionMensajes.appendChild(parrafo)

    botonFuego.disabled = true;
    botonAgua.disabled = true;
    botonTierra.disabled = true;

    //Mostrar boton de reiniciar

    sectionReiniciarOcultamiento.style.display = "block";
}

function indexAmbosOponentes(jugador, enemigo) {
    indexAtaqueJugador = ataqueJugador[jugador]
    indexAtaqueEnemigo = ataqueEnemigo[enemigo]
}

function combate() {

    for (let index = 0; index < ataqueJugador.length; index++)
    {
        if(ataqueJugador[index] === ataqueEnemigo[index]) {
            indexAmbosOponentes(index, index)
            textoCombate("Empate")
        } 
        else if (ataqueJugador[index] == "Agua" && ataqueEnemigo[index] == "Fuego" ||ataqueJugador[index] == "Fuego" && ataqueEnemigo[index] == "Tierra" || ataqueJugador[index] == "Tierra" && ataqueEnemigo[index] == "Agua") {
            indexAmbosOponentes(index, index)
            textoCombate("Ganaste")
            victoriasJugador ++
            spanVidasJugador.innerHTML = victoriasJugador
            // spanVidasEnemigo.innerHTML = vidasEnemigo
        }
        else {
            indexAmbosOponentes(index, index)
            textoCombate("Perdiste");
            victoriasEnemigo ++
            spanVidasEnemigo.innerHTML = victoriasEnemigo
        }
    }
    revisarVictorias()
}

function revisarVictorias() {
    if (victoriasJugador === victoriasEnemigo) {
        crearMensajeFinal("Empate !! 😕")
    } else if (victoriasJugador > victoriasEnemigo) {
        crearMensajeFinal("Felicidades !! Ganaste 😊")
    } 
    else 
    {
        crearMensajeFinal("Lo siento !! Perdiste 😔")
    }
}

function reiniciarJuego() {
    location.reload();
}

function enviarPosicion(x, y) {
    fetch(`http://localhost:8080/mokepon/${jugadorId}/posicion`, {
        method: "post",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            x,
            y
        })
    })
    .then(function (res) {
        if (res.ok) {
            res.json()
                .then(function ({ enemigos }) {
                    console.log(enemigos)
                    enemigos.forEach(function (enemigo) {
                        let mokeponEnemigo = null
                        const mokeponNombre = enemigo.mokepon.nombre || ""
                        if (mokeponNombre === "Hipodoge") {
                            mokeponEnemigo = new Mokepon('Hipodoge', './assets/mokepons_mokepon_hipodoge_attack.png', 5, './assets/hipodoge.png')
                        } else if (mokeponNombre === "Capipepo") {
                            mokeponEnemigo = new Mokepon('Capipepo', './assets/mokepons_mokepon_capipepo_attack.png', 5, './assets/capipepo.png')
                        } else if (mokeponNombre === "Ratigueya") {
                            mokeponEnemigo = new Mokepon('Ratigueya', './assets/mokepons_mokepon_ratigueya_attack.png', 5, './assets/ratigueya.png')
                        }

                        mokeponEnemigo.x = enemigo.x
                        mokeponEnemigo.y = enemigo.y

                        mokeponEnemigo.pintarMokepon()
                    })
                })
        }
    })
}

function pintarCanvas() {

    // console.log(mascotaJugadorObjeto)

    mascotaJugadorObjeto.x = mascotaJugadorObjeto.x + mascotaJugadorObjeto.velocidadX
    mascotaJugadorObjeto.y = mascotaJugadorObjeto.y + mascotaJugadorObjeto.velocidadY
    lienzo.clearRect(0, 0, mapa.width, mapa.height)
    lienzo.drawImage(
        mapaBackground,
        0,
        0,
        mapa.width,
        mapa.height
    )
    mascotaJugadorObjeto.pintarMokepon()

    enviarPosicion(mascotaJugadorObjeto.x, mascotaJugadorObjeto.y)

    hipodogeEnemigo.pintarMokepon()
    capipepoEnemigo.pintarMokepon()
    ratigueyaEnemigo.pintarMokepon()
    langostelvisEnemigo.pintarMokepon()
    pydosEnemigo.pintarMokepon()
    tucapalmaEnemigo.pintarMokepon()

    if (mascotaJugadorObjeto.velocidadX !== 0 || mascotaJugadorObjeto.velocidadY !== 0) {
        revisarColision(hipodogeEnemigo)
        revisarColision(capipepoEnemigo)
        revisarColision(ratigueyaEnemigo)
        revisarColision(langostelvisEnemigo)
        revisarColision(pydosEnemigo)
        revisarColision(tucapalmaEnemigo)
    }
}

function moverDerecha () {
    mascotaJugadorObjeto.velocidadX = 5
}

function moverIzquierda () {
    mascotaJugadorObjeto.velocidadX = -5
}

function moverArriba () {
    mascotaJugadorObjeto.velocidadY = -5
}

function moverAbajo () {
    mascotaJugadorObjeto.velocidadY = 5
}

function detenerMovimiento() {

    mascotaJugadorObjeto.velocidadX = 0
    mascotaJugadorObjeto.velocidadY = 0
}

function sePresionoUnaTecla(event) {
    switch (event.key) {
        case "ArrowUp":
            moverArriba()
            break;
        case "ArrowDown":
            moverAbajo()
            break;
        case "ArrowRight":
            moverDerecha()
            break;
        case "ArrowLeft":
            moverIzquierda()
            break;
        default:
            break;
    }
}

function iniciarMapa() {
    mapa.width = 320
    mapa.height = 240
    mascotaJugadorObjeto = obtenerObjetoMascota(mascotaJugador)
    console.log(mascotaJugadorObjeto, mascotaJugador)
    intervalo = setInterval(pintarCanvas, 50);

    window.addEventListener("keydown", sePresionoUnaTecla);

    window.addEventListener("keyup", detenerMovimiento);
}
//con esta funcion estamos seleccionando el objeto completo que pertenece al mokepon, por ejemplo personajes diferentes de capipepo
function obtenerObjetoMascota() {
    for (let i = 0; i < mokepones.length; i++) {
        if (mascotaJugador === mokepones[i].nombre) {
            return mokepones[i]
        }
    }
}

function revisarColision(enemigo) {
    const arribaEnemigo = enemigo.y
    const abajoEnemigo = enemigo.y + enemigo.alto
    const derechaEnemigo = enemigo.x + enemigo.ancho
    const izquierdaEnemigo = enemigo.x 

    const arribaMascota = mascotaJugadorObjeto.y
    const abajoMascota = mascotaJugadorObjeto.y + mascotaJugadorObjeto.alto
    const derechaMascota = mascotaJugadorObjeto.x + mascotaJugadorObjeto.ancho
    const izquierdaMascota = mascotaJugadorObjeto.x 

    if (abajoMascota < arribaEnemigo || 
        arribaMascota > abajoEnemigo ||
        derechaMascota < izquierdaEnemigo ||
        izquierdaMascota > derechaEnemigo
        ) {
            return 
        }
    detenerMovimiento()
    console.log('Se detecto una colision')
    clearInterval(intervalo)
    sectionVerMapa.style.display = "none"    
    sectionSeleccionarAtaqueOcultamiento.style.display = "flex";
    seleccionarMascotaEnemigo(enemigo);
    alert("Hay colisión" + "con " + enemigo.nombre)    
}

//Esta parte es importante, sirve para evitar que la logica se intente ejecutar antes de que se terminen de cargar los elementos html
window.addEventListener("load", iniciarJuego)
