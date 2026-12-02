document.addEventListener('DOMContentLoaded', () => {
    window.scrollTo({ top: 0, behavior: 'instant' });

    const pantallaSobre = document.getElementById("pantalla-sobre");
    const contenedorSobre = document.getElementById("contenedor-sobre");
    const miAudio = document.getElementById("myAudio");
    const audioSobre = document.getElementById("audioSobre");
    const playBtn = document.getElementById("playBtn");
    let isPlaying = false;

    function reproducirSonido() {
        if (audioSobre) {
            audioSobre.volume = 0.45;
            audioSobre.currentTime = 0;
            audioSobre.play().catch(() => {});
        }
    }

    // 1. ENTRADA (ÚNICO MOMENTO DONDE SUENA EL EFECTO) Y MÚSICA TECHNO
    if (contenedorSobre && pantallaSobre) {
        const entrarInvitacion = () => {
            window.scrollTo({ top: 0, behavior: 'instant' });
            reproducirSonido();
            contenedorSobre.classList.add("abierto");

            if (miAudio) {
                miAudio.volume = 0.8;
                miAudio.play().then(() => {
                    isPlaying = true;
                    playBtn.innerHTML = "⏸";
                }).catch(() => {
                    playBtn.innerHTML = "▶";
                });
            }

            setTimeout(() => {
                pantallaSobre.style.opacity = "0";
                setTimeout(() => {
                    pantallaSobre.style.display = "none";
                    document.body.classList.remove("bloqueado");
                    iniciarObservadorPantallas();
                }, 750);
            }, 600);
        };

        contenedorSobre.addEventListener("click", entrarInvitacion);
        contenedorSobre.addEventListener("touchend", (e) => {
            e.preventDefault();
            entrarInvitacion();
        }, { once: true });
    }

    // 2. BOTÓN FLOTANTE DE MÚSICA
    if (playBtn && miAudio) {
        playBtn.addEventListener("click", () => {
            if (isPlaying) {
                miAudio.pause();
                playBtn.innerHTML = "▶";
            } else {
                miAudio.play();
                playBtn.innerHTML = "⏸";
            }
            isPlaying = !isPlaying;
        });
    }

    // 3. MÁQUINA DE ESCRIBIR
    function escribirTexto(elemento) {
        if (elemento.dataset.escrito === "true") return;
        elemento.dataset.escrito = "true";

        const textoCompleto = elemento.getAttribute("data-texto");
        elemento.textContent = "";
        let i = 0;

        const intervalo = setInterval(() => {
            if (i < textoCompleto.length) {
                elemento.textContent += textoCompleto.charAt(i);
                i++;
            } else {
                clearInterval(intervalo);
            }
        }, 30);
    }

    // 4. ANIMACIÓN AL BAJAR POR LAS 5 PANTALLAS (SIN SONIDO AL DESLIZAR)
    function iniciarObservadorPantallas() {
        const hojas = document.querySelectorAll(".animar-hoja");
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.classList.contains("visible")) {
                    entry.target.classList.add("visible");

                    const textos = entry.target.querySelectorAll(".texto-maquina");
                    textos.forEach(t => setTimeout(() => escribirTexto(t), 350));
                }
            });
        }, { threshold: 0.2 });

        hojas.forEach(hoja => observer.observe(hoja));
    }

    // 5. CUENTA REGRESIVA: Sábado 05 de Diciembre de 2026 a las 7:30 PM
    const fechaEvento = new Date("Dec 05, 2026 19:30:00").getTime();

    function actualizarContador() {
        const ahora = new Date().getTime();
        const distancia = fechaEvento - ahora;

        if (distancia <= 0) {
            document.getElementById("days").innerText = "00";
            document.getElementById("hours").innerText = "00";
            document.getElementById("minutes").innerText = "00";
            document.getElementById("seconds").innerText = "00";
            return;
        }

        const d = Math.floor(distancia / (1000 * 60 * 60 * 24));
        const h = Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((distancia % (1000 * 60)) / 1000);

        document.getElementById("days").innerText = d < 10 ? "0" + d : d;
        document.getElementById("hours").innerText = h < 10 ? "0" + h : h;
        document.getElementById("minutes").innerText = m < 10 ? "0" + m : m;
        document.getElementById("seconds").innerText = s < 10 ? "0" + s : s;
    }

    actualizarContador();
    setInterval(actualizarContador, 1000);

    // 6. AUTO-DETECTOR DE EXTENSIONES (.jpg, .jpeg, .png, .webp)
    const formatos = ['.jpg', '.jpeg', '.png', '.webp'];
    document.querySelectorAll('img').forEach(img => {
        let intento = 0;
        img.addEventListener('error', function() {
            if (intento < formatos.length) {
                const rutaBase = this.src.replace(/\.(jpg|jpeg|png|webp)$/i, '');
                this.src = rutaBase + formatos[intento];
                intento++;
            } else {
                this.style.display = 'none';
            }
        });
    });
});