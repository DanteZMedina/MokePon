

let ataqueJugador = "";
let ataqueEnemigo = "";
let resultadoCombate = "";
let vidasJugador = 3;
let vidasEnemigo = 3;


function iniciarJuego() {

    //ocultar seccion de seleccionar ataque.
    let sectionSeleccionarAtaqueOcultamiento = document.getElementById("seleccionar-ataque");
    sectionSeleccionarAtaqueOcultamiento.style.display = "none";
    //Ocultar boton de reiniciar 
    let sectionReiniciarOcultamiento = document.getElementById("reiniciar");
    sectionReiniciarOcultamiento.style.display = "none";

    let botonMascotaJugador = document.getElementById("boton-mascota")
    botonMascotaJugador.addEventListener("click", selecionarMascotaJugador)

    let botonFuego = document.getElementById("boton-fuego");
    botonFuego.addEventListener("click", ataqueFuego);

    let botonAgua = document.getElementById("boton-agua");
    botonAgua.addEventListener("click", ataqueAgua);

    let botonTierra = document.getElementById("boton-tierra");
    botonTierra.addEventListener("click", ataqueTierra);

    let botonReiniciar = document.getElementById("boton-reiniciar");
    botonReiniciar.addEventListener("click", reiniciarJuego);

}

function selecionarMascotaJugador() {
    //ocultamos la seccion de seleccionar mascota
    let sectionSeleccionarMascotaOcultamiento = document.getElementById("seleccionar-mascota");
    sectionSeleccionarMascotaOcultamiento.style.display = "none";

    let sectionSeleccionarAtaqueOcultamiento = document.getElementById("seleccionar-ataque");
    sectionSeleccionarAtaqueOcultamiento.style.display = "flex";
    let inputHipodoge = document.getElementById("hipodoge");
    let inputCapipepo = document.getElementById("capipepo");
    let inputRatigueya = document.getElementById("ratigueya");
    //Con la siguiente linea mainupulamos el DOM, primero buscamos en HTML la etiqueta que contenga el id = "mascota-jugador" y una vez que lo tengamos seleccionado lo asignamos a una variable. Posteriormente con el metodo .innerHTML podemos modificar su valor dentro de la etiqueta SPAN (que es la que fue utilizada para ser dinámica)
    let eleccionMascotaJugador = document.getElementById("mascota-jugador");

    if (inputHipodoge.checked) {
        // alert("Seleccionaste a Hipodoge") 
        eleccionMascotaJugador.innerHTML = "Hipodoge"
        seleccionarMascotaEnemigo()
    }
    else if (inputCapipepo.checked) {
        // alert("Seleccionaste a Capipepo")
        eleccionMascotaJugador.innerHTML = "Capipepo"
        seleccionarMascotaEnemigo()
    }
    else if (inputRatigueya.checked) {
        // alert("Seleccionaste a Ratigueya")
        eleccionMascotaJugador.innerHTML = "Ratigueya"
        seleccionarMascotaEnemigo()
    }
    else {
        alert("Por favor selecciona una mascota");
        reiniciarJuego();
    }

}

function aleatorio (min, max){
    return Math.floor(Math.random() * (max-min+1) + min)
}

function seleccionarMascotaEnemigo() {
    let mascotaAleatoria = aleatorio(1,3)
    let spanMascotaEnemigo = document.getElementById('mascota-enemigo')

    if (mascotaAleatoria == 1) {
        spanMascotaEnemigo.innerHTML = 'Hipodoge'
    } else if (mascotaAleatoria == 2) {
        spanMascotaEnemigo.innerHTML = 'Capipepo'
    } else {
        spanMascotaEnemigo.innerHTML = 'Ratigueya'
    }

}

function ataqueFuego() {
    ataqueJugador = "Fuego"
    // alert("Atacaste con: " + ataqueJugador + "🔥")
    ataqueAleatorioEnemigo()
    // combate()

}

function ataqueAgua() {
    ataqueJugador = "Agua"
    // alert("Atacaste con: " + ataqueJugador + "💧")
    ataqueAleatorioEnemigo()
    // combate()
}

function ataqueTierra() {
    ataqueJugador = "Tierra"
    // alert("Atacaste con: " + ataqueJugador + "🌱")
    ataqueAleatorioEnemigo()
    // combate()
}

function ataqueAleatorioEnemigo (){
    let attackAleatorio = aleatorio(1,3);
    
    if (attackAleatorio == 1) {
        ataqueEnemigo = "Agua"
       // alert("El enemigo ataco con: " + ataqueEnemigo);
    }
    else if (attackAleatorio == 2) {
        ataqueEnemigo = "Fuego"
        //alert("El enemigo atacó con: " + ataqueEnemigo);
    } else {
        ataqueEnemigo = "Tierra"
        //alert("El enemigo atacó con: " + ataqueEnemigo)
    }
    combate()
    
}

function textoCombate (resultado) {

    let sectionMensajes = document.getElementById("resultado");
    let ataquesDelJugador = document.getElementById("ataques-del-Jugador");
    let ataquesDelEnemigo = document.getElementById("ataques-del-enemigo");

    let nuevoAtaqueDelJugador = document.createElement("p");
    let nuevoAtaqueDelEnemigo = document.createElement("p");

    sectionMensajes.innerHTML = resultado;
    nuevoAtaqueDelJugador = ataqueJugador;
    nuevoAtaqueDelEnemigo = ataqueEnemigo;

    ataquesDelJugador.innerHTML = ataqueJugador;
    ataquesDelEnemigo.innerHTML = ataqueEnemigo;

}

function crearMensajeFinal (resultadoFinal) {

    let sectionMensajes = document.getElementById("resultado");

    //let parrafo = document.createElement("p");
    sectionMensajes.innerHTML = resultadoFinal;
    // sectionMensajes.appendChild(parrafo)

    let botonFuego = document.getElementById("boton-fuego");
    botonFuego.disabled = true;

    let botonAgua = document.getElementById("boton-agua");
    botonAgua.disabled = true;

    let botonTierra = document.getElementById("boton-tierra");
    botonTierra.disabled = true;

    //Mostrar boton de reiniciar
    let sectionReiniciarOcultamiento = document.getElementById("reiniciar");
    sectionReiniciarOcultamiento.style.display = "block";

}

 function combate() {

    let spanVidasJugador = document.getElementById("vidas-jugador");
    let spanVidasEnemigo = document.getElementById("vidas-enemigo");
    
     //while ( vidasJugador > 0 || vidasEnemigo > 0) {    
        if (ataqueJugador == ataqueEnemigo){
            resultadoCombate = "Empate";
            textoCombate("Empate")
        }
        else if (ataqueJugador == "Agua" && ataqueEnemigo == "Fuego" || ataqueJugador == "Fuego" && ataqueEnemigo == "Tierra" || ataqueJugador == "Tierra" && ataqueEnemigo == "Agua") {
            resultadoCombate = "Ganaste";
            textoCombate("Ganaste")
            vidasEnemigo --
            spanVidasEnemigo.innerHTML = vidasEnemigo
        } else {
            resultadoCombate = "Perdiste";
            textoCombate("Perdiste")
            vidasJugador --
            spanVidasJugador.innerHTML = vidasJugador;
        }
    //}

    revisarVidas()

}

function revisarVidas() {
    if (vidasEnemigo == 0) {
        crearMensajeFinal("Felicidades !! Ganaste 😄")

    } else if (vidasJugador == 0) {
        crearMensajeFinal("Lo siento !! Perdiste 😔")
    }
}

function reiniciarJuego() {
    location.reload();
}

//Esta parte es importante, sirve para evitar que la logica se intente ejecutar antes de que se terminen de cargar los elementos html 
window.addEventListener("load", iniciarJuego)
