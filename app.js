
const REGEX_TIEMPO = /^([1-9]|[1-5][0-9]|60)$/;


const inputTiempo = document.getElementById("tiempoInput");
const pantallaReloj = document.getElementById("pantallaReloj");
const contenedorCohete = document.getElementById("cohete");
const botonLanzar = document.getElementById("botonLanzar"); 


let tiempoRestante = 0; 
let motorTimer = null;  

function iniciarCuentaRegresiva() {
    let valorSujeto = inputTiempo.value;

    if (REGEX_TIEMPO.test(valorSujeto)) {
        
        if (motorTimer !== null) {
            clearInterval(motorTimer);
        }

        tiempoRestante = parseInt(valorSujeto);
        pantallaReloj.textContent = tiempoRestante;
        contenedorCohete.textContent = ""; 

        motorTimer = setInterval(function() {
            
            tiempoRestante = tiempoRestante - 1;
            pantallaReloj.textContent = tiempoRestante;
            
            if (tiempoRestante === 0) {
                clearInterval(motorTimer); 
                motorTimer = null;         
                contenedorCohete.textContent = "🚀 ¡DESPEGUEE! 🌟";
            }

        }, 1000); 

    } else {
        alert("¡Error! Por favor ingresa un número válido entre 1 y 60.");
    }
}

botonLanzar.addEventListener("click", iniciarCuentaRegresiva);