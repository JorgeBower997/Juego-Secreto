let numeroSecreto = 0;
let intentos =0; 
let listaNumeroSorteados = [];
let numeroMaximo = 10;
console.log(`El numero secreto es:${numeroSecreto}`);

function asignarTextoElemento (elemento, texto){
    let elementoHTML = document.querySelector (elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento () {
    let numeroDeUsuario = parseInt(document.getElementById("valorUsuario").value);
              
        if (numeroDeUsuario === numeroSecreto){
        asignarTextoElemento("p", `Acertaste el numero secreto en ${intentos} ${(intentos === 1) ? "vez" : "veces" }`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else{
        //El usuario no acerto
        if (numeroDeUsuario > numeroSecreto){ 
            asignarTextoElemento("p", "El numero secreto es menor");
        } else{
            asignarTextoElemento("p", "El numero secreto es mayor");
        }
        intentos++;
        limpiarCaja();
    }
    return;
}

function limpiarCaja (){
    let valorCaja = document.querySelector("#valorUsuario").value='';
    //En lugar de usar querySelector,  tambien se puede usar getElementById("valorUsusario") ambas formas son validas.
}


function generarNumeroSecreto() {
    let numeroGenerados = Math.floor(Math.random()*numeroMaximo)+1;   

    console.log(numeroGenerados);
    console.log(listaNumeroSorteados);
    //Si ya sorteamos todos  los numeros
    if (listaNumeroSorteados.length == numeroMaximo){
        asignarTextoElemento('p','Ya se sortearon todos los numeros posibles'); 
    }else{

        //Si el numero generado esta en la lista
        if (listaNumeroSorteados.includes(numeroGenerados)){
            return generarNumeroSecreto();
        } else{
            listaNumeroSorteados.push(numeroGenerados);
            return numeroGenerados; 
        }
    }
}
function condicionesIniciales(){
    asignarTextoElemento ("h1", "Juego del Numero secreto");
    asignarTextoElemento ("p", `Indica un numero del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto ();
    intentos=1;
}

function reiniciarJuego() {
    //Limpiar la caja
    limpiarCaja();
    //Indicar intervalo de numeros
    condicionesIniciales();
    //Generar el numero aleatorio
    //Desahabilitar el boton NuevoJuego

    //Inicializar el numero de intentos
    document.querySelector('#reiniciar').setAttribute('disabled','true');

    
}

condicionesIniciales();

