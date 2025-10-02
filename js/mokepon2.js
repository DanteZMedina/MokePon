
function iniciarJuego() {
    let botonMascotaJugador = document.getElementById("boton-mascota")
   //  botonMascotaJugador.addEventListener("click", selecionarMascotaJugador)

   let eleccionMascotaJugador = document.getElementById("mascota-jugador");
   const boton_mascota = document.querySelector("#boton-mascota"); 
   const output = document.querySelector("#output");
   const radioButtons = document.querySelectorAll('input[name="mascota"]');
   boton_mascota.addEventListener("click", () => {
       let selectedPet;
       for (const radioButton of radioButtons) {
           if (radioButton.checked) {
               selectedPet = radioButton.value;
               eleccionMascotaJugador.innerHTML = selectedPet
               seleccionarMascotaEnemigo()


               break;
           }
       }
       output.innerText = selectedPet ? `You selected have selected ${selectedPet}` : `You haven't selected any pet`;
       botonMascotaJugador.addEventListener("click",selecionarMascotaJugador(selectedPet));
   });

}



function selecionarMascotaJugador(selectedPet) {
   alert("Seleccionaste a:  " + selectedPet + " de Mascota")
}

function aleatorio (min, max){
    return Math.floor(Math.random() * (max-min+1) + min)
}

function seleccionarMascotaEnemigo() {
    let ataqueAleatorio = aleatorio(1,3);
    let eleccionMascotaEnemigo = document.getElementById("mascota-enemigo");

    if (ataqueAleatorio == 1) {
        eleccionMascotaEnemigo.innerHTML = "Hipodoge"
    }
    else if (ataqueAleatorio == 2) {
        //Capipepo
        eleccionMascotaEnemigo.innerHTML = "Capipepo";
    }
    else {
        //Ratigueya
        eleccionMascotaEnemigo.innerHTML = "Ratigueya";
    }
}

window.addEventListener("load", iniciarJuego)

// function selecionarMascotaJugador() {
//     let inputHipodoge = document.getElementById("hipodoge");
//     let inputCapipepo = document.getElementById("capipepo");
//     let inputRatigueya = document.getElementById("ratigueya");
//     //Con la siguiente linea mainupulamos el DOM, primero buscamos en HTML la etiqueta que contenga el id = "mascota-jugador" y una vez que lo tengamos seleccionado lo asignamos a una variable. Posteriormente con el metodo .innerHTML podemos modificar su valor dentro de la etiqueta SPAN (que es la que fue utilizada para ser dinámica)
//     let eleccionMascotaJugador = document.getElementById("mascota-jugador");

//     if (inputHipodoge.checked) {
//         alert("Seleccionaste a Hipodoge") 
//         eleccionMascotaJugador.innerHTML = "Hipodoge"
//     }
//     else if (inputCapipepo.checked) {
//         alert("Seleccionaste a Capipepo")
//         eleccionMascotaJugador.innerHTML = "Capipepo"
//     }
//     else if (inputRatigueya.checked) {
//         alert("Seleccionaste a Ratigueya")
//         elecceleccionMascotaJugador.innerHTML = "Ratigueya"
//     }
//     else {
//         alert("Por favor selecciona una mascota");
//     }
// }