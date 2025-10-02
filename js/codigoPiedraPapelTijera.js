
function aleatorio (min, max){
    return Math.floor(Math.random() * (max-min+1) + min)
}

function eleccion (jugada) {
    let resultado = "";
    if (jugada == 1){
        resultado = " Rock🥌";
    } 
    else if(jugada == 2){
        resultado = "Papel📃";
    }
    else if(jugada == 3){
        resultado = "Tijeras ✂️";
    }
    else {
        resultado = "Elegiste el camino de la muerte ☠💀☠";
    }
    return resultado;
}
    // 1 es piedra
    // 2 es papel
    // 3 es tijera
    let jugador = 0;
    let min = 1;
    let max = 3;
    let pc = 0;
    let score = 0;
    let triunfos = 0;
    let perdidas = 0;
    while (triunfos < 3 && perdidas < 3){
        
    let pc = aleatorio (1,3)
        jugador = prompt("Elige: 1 Piedra, 2 Papel, 3 Tijera")
        //alert("Elegiste: " + jugador)
        alert("PC Elige: " + eleccion(pc));
        alert("Tu elección: " + eleccion(jugador));
        // COMBATE
        if (pc == jugador) {
            alert("Empate")

        } else if (jugador == 1 && pc == 3 || jugador == 2 && pc == 1 || jugador == 3 && pc == 2 ) {
            alert("Ganaste");
            triunfos = triunfos + 1;
        }
        else {
            alert("Perdiste")
            perdidas = perdidas + 1;
        } 
    }
    alert("Ganaste " + triunfos + " Veces. Perdiste " + perdidas + " veces.");
