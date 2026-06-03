function mostrarMensaje(tipo){

const mensajes = {

sonrisa:[

`Habia un pollito que se llamaba pegamento, se cayó y se pegó JAJAJAJA.

No me dejes :(

Te amo como no tienes idea.`

],

bonito:[

`Me empezaste a gustar luego de pasar varios días hablando.

Me atrapó el hecho de no dejarte vencer y tener un carácter fuerte.

Sé que fue difícil el camino que nos llevó hasta acá, pero me recuerda que lo bonito cuesta en llegar.`

],

seguir:[

`No tienes que resolver todos los problemas hoy.

No tienes que demostrarle nada a nadie.

Está bien sentirte cansada.

Está bien detenerte un momento.

Estoy orgulloso de ti.

No dejes que nada ni nadie te detenga.

TE AMO ❤️`

],

abrazo:[

`A veces no hacen falta grandes discursos.

Y créeme que me gustaría resolver todo lo que te tiene mal, pero no puedo y eso a veces me frustra.

Pero recuerda que no estás sola.

Aunque no sea gran cosa, estoy para ti.

Y no pasa nada si quieres contarme cosas o simplemente estar conmigo.`

]

};

document.getElementById("mensaje").innerHTML =
mensajes[tipo][0];

}

// ===== MÚSICA =====

const musica = document.getElementById("musica");
const botonMusica = document.getElementById("musicaBtn");

musica.volume = 0.25;

botonMusica.addEventListener("click", () => {

    if (musica.paused) {

        musica.play();

        botonMusica.innerHTML = "⏸️ Pausar música";

    } else {

        musica.pause();

        botonMusica.innerHTML = "🎵 Reproducir música";

    }

});