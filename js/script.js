 const interruptorTema = document.getElementById("tema");
    try { interruptorTema.checked = localStorage.getItem("tema") === "oscuro"; } catch (e) {}
    interruptorTema.addEventListener("change", function () {
        try { localStorage.setItem("tema", interruptorTema.checked ? "oscuro" : "claro"); } catch (e) {}
    }

);
      alert(
        "¡Bienvenido a Rincón Criollo! 🧉\n\n" +
        "La cocina argentina es mucho más que recetas: es tradición, cultura y amor por los buenos sabores.\n\n" +
        "Disfrutá de esta ricas receta bajonera, perfecta para un dia de lluevia, ademas pasa a conocer un poco de su historia y descubrí los sabores de nuestro país.\n\n" +
        "¡Gracias por pasar por aca capo, muy buen provecho! 😎"
    );

        const carrusel = document.querySelector(".carrusel");
    const pista = carrusel.querySelector(".carrusel-pista");
    let moviendo = false;
    let pausado = false;

    function mover(adelante) {
        if (moviendo) return;
        moviendo = true;

        if (!adelante) {
            pista.style.transition = "none";
            pista.prepend(pista.lastElementChild);
            pista.style.transform = "translateX(-100%)";
            pista.offsetWidth;
        }

        pista.style.transition = "transform 0.8s ease";
        pista.style.transform = adelante ? "translateX(-100%)" : "translateX(0)";

        setTimeout(function () {
            if (adelante) {
                pista.style.transition = "none";
                pista.append(pista.firstElementChild);
                pista.style.transform = "translateX(0)";
            }
            moviendo = false;
        }, 800);
    }

    carrusel.querySelector(".siguiente").onclick = function () { mover(true); };
    carrusel.querySelector(".anterior").onclick = function () { mover(false); };
    carrusel.onmouseenter = function () { pausado = true; };
    carrusel.onmouseleave = function () { pausado = false; };

    setInterval(function () {
        if (!pausado) mover(true);
    }, 4000);