        // ===== Funcionalidad para el menú deslizante =====
        const menuDeslizante = document.getElementById('menuDeslizante');
        const botonCerrarMenu = document.getElementById('botonCerrarMenu');
        const capaSuperpuestaMenu = document.getElementById('capaSuperpuestaMenu');
        // Se inicializan las variables de los asides al cargar el DOM.
        // Se añaden comprobaciones de nulidad en las funciones donde se usan.
        const panelLateralPerfil = document.getElementById('panelLateralPerfil');
        const panelLateralNosotros = document.getElementById('panelLateralNosotros');
        const panelLateralBlog = document.getElementById('panelLateralBlog'); 
        const panelLateralServicios = document.getElementById('panelLateralServicios');
        const panelLateralTienda = document.getElementById('panelLateralTienda');
        const panelLateralEquipo = document.getElementById('panelLateralEquipo');
        const panelLateralContacto = document.getElementById('panelLateralContacto');
        const panelLateralFAQ = document.getElementById('panelLateralFAQ'); 
        const panelLateralPoliticas = document.getElementById('panelLateralPoliticas'); 
        const panelLateralTerminos = document.getElementById('panelLateralTerminos'); 
        const panelLateralProyectos = document.getElementById('panelLateralProyectos'); // Nuevo panel de Proyectos
        const areaLogo = document.getElementById('areaLogo'); // Obtener el elemento del logo

        /**
         * Cierra todos los paneles laterales (asides) y, opcionalmente, el menú principal.
         * También oculta el overlay y re-habilita el scroll del cuerpo si no hay paneles activos.
         * Esta función es la "maestra" para resetear el estado de la UI.
         * @param {boolean} [cerrarMenu=true] - Si es `true`, también cierra el menú principal. Por defecto es `true`.
         */
        function cerrarTodosLosPaneles(cerrarMenu = true) {
            // Cierra el menú principal si se indica y está activo
            if (cerrarMenu && menuDeslizante && menuDeslizante.classList.contains('activo')) {
                menuDeslizante.classList.remove('activo');
            }
            // Cierra todos los asides, verificando si existen
            if (panelLateralPerfil) panelLateralPerfil.classList.remove('activo-aside');
            if (panelLateralNosotros) panelLateralNosotros.classList.remove('activo-aside');
            if (panelLateralBlog) panelLateralBlog.classList.remove('activo-aside'); 
            if (panelLateralServicios) panelLateralServicios.classList.remove('activo-aside');
            if (panelLateralTienda) panelLateralTienda.classList.remove('activo-aside');
            if (panelLateralEquipo) panelLateralEquipo.classList.remove('activo-aside');
            if (panelLateralContacto) panelLateralContacto.classList.remove('activo-aside');
            if (panelLateralFAQ) panelLateralFAQ.classList.remove('activo-aside'); 
            if (panelLateralPoliticas) panelLateralPoliticas.classList.remove('activo-aside'); 
            if (panelLateralTerminos) panelLateralTerminos.classList.remove('activo-aside'); 
            if (panelLateralProyectos) panelLateralProyectos.classList.remove('activo-aside'); // Cierra el nuevo panel de Proyectos

            // Reset skill bars if panelLateralPerfil is being closed or if it's currently open and being closed by this function
            if (panelLateralPerfil && !panelLateralPerfil.classList.contains('activo-aside')) {
                restablecerBarrasHabilidad();
            }

            // Solo oculta el overlay y permite el desplazamiento del cuerpo
            // si NINGÚN aside está activo Y el menú NO está activo.
            const todosLosPanelesLaterales = [panelLateralPerfil, panelLateralNosotros, panelLateralBlog, panelLateralServicios, panelLateralTienda, panelLateralEquipo, panelLateralContacto, panelLateralFAQ, panelLateralPoliticas, panelLateralTerminos, panelLateralProyectos]; // Añadir el nuevo panel aquí
            const algunPanelLateralActivo = todosLosPanelesLaterales.some(aside => aside && aside.classList.contains('activo-aside'));
            if (!algunPanelLateralActivo && (!menuDeslizante || !menuDeslizante.classList.contains('activo'))) {
                if (capaSuperpuestaMenu) capaSuperpuestaMenu.classList.remove('visible');
                document.body.classList.remove('no-scroll');
            }
        }

        /**
         * Cierra todos los asides (paneles laterales) excepto el que se le pase.
         * No afecta el estado del menú principal.
         * @param {HTMLElement} [excluirPanelLateral] - El elemento aside a excluir del cierre.
         */
        function cerrarOtrosPanelesLaterales(excluirPanelLateral = null) {
            const panelesLaterales = [panelLateralPerfil, panelLateralNosotros, panelLateralBlog, panelLateralServicios, panelLateralTienda, panelLateralEquipo, panelLateralContacto, panelLateralFAQ, panelLateralPoliticas, panelLateralTerminos, panelLateralProyectos]; // Añadir el nuevo panel aquí
            panelesLaterales.forEach(aside => {
                // Asegurarse de que el elemento 'aside' existe antes de intentar acceder a sus propiedades.
                if (aside) {
                    if (aside.id !== (excluirPanelLateral ? excluirPanelLateral.id : null) && aside.classList.contains('activo-aside')) {
                        aside.classList.remove('activo-aside');
                        // If the panelLateralPerfil is being closed by this function, reset its skill bars
                        if (aside === panelLateralPerfil) {
                            restablecerBarrasHabilidad();
                        }
                    }
                } else {
                    // console.warn(`Uno de los elementos aside esperados no se encontr\u00f3 en el DOM al intentar cerrarlo: ${aside ? aside.id : 'undefined'}.`);
                }
            });
        }

        /**
         * Alterna la visibilidad del menú deslizante principal.
         * Maneja el icono del botón y la superposición de fondo.
         */
        function alternarMenuDeslizante() {
            // Si el menú se está abriendo
            if (menuDeslizante && !menuDeslizante.classList.contains('activo')) {
                cerrarOtrosPanelesLaterales(null); // Cierra cualquier aside abierto primero
                menuDeslizante.classList.add('activo');
                if (capaSuperpuestaMenu) capaSuperpuestaMenu.classList.add('visible'); // El overlay está activo cuando el menú está abierto
                document.body.classList.add('no-scroll'); // Deshabilita el scroll cuando el menú está abierto
            } else if (menuDeslizante) { // Si el menú se está cerrando
                menuDeslizante.classList.remove('activo');
                // Solo oculta el overlay y habilita el scroll si no hay ningún otro aside activo
                const todosLosPanelesLaterales = [panelLateralPerfil, panelLateralNosotros, panelLateralBlog, panelLateralServicios, panelLateralTienda, panelLateralEquipo, panelLateralContacto, panelLateralFAQ, panelLateralPoliticas, panelLateralTerminos, panelLateralProyectos]; // Añadir el nuevo panel aquí
                const algunPanelLateralActivo = todosLosPanelesLaterales.some(aside => aside && aside.classList.contains('activo-aside'));
                if (!algunPanelLateralActivo && capaSuperpuestaMenu) {
                    capaSuperpuestaMenu.classList.remove('visible');
                    document.body.classList.remove('no-scroll');
                }
            }
        }

        /**
         * Función unificada para alternar la visibilidad de un aside (panel lateral)
         * cuando se hace clic en un enlace de navegación.
         * @param {HTMLElement} panelLateralObjetivo - El elemento aside específico a alternar.
         */
        function alternarPanelLateralDesdeNav(panelLateralObjetivo) {
            // Si el aside objetivo ya está abierto, lo cerramos (y el menú principal)
            if (panelLateralObjetivo && panelLateralObjetivo.classList.contains('activo-aside')) {
                cerrarTodosLosPaneles(true); // Siempre cierra el menú principal también en este caso
                return;
            }

            // Cierra cualquier otro aside que esté abierto antes de abrir el nuevo
            cerrarOtrosPanelesLaterales(panelLateralObjetivo);
            if (panelLateralPerfil && panelLateralPerfil !== panelLateralObjetivo) {
                restablecerBarrasHabilidad(); // Resetea las barras de habilidad si panelLateralPerfil se está cerrando
            }

            // Abre el aside objetivo
            if (panelLateralObjetivo) {
                panelLateralObjetivo.classList.add('activo-aside');
                if (panelLateralObjetivo === panelLateralPerfil) {
                    animarBarrasHabilidad(); // Anima solo si se abre panelLateralPerfil
                }
            }
            // Asegura que el overlay y el no-scroll se activen si el menú o un aside están activos
            if (capaSuperpuestaMenu) capaSuperpuestaMenu.classList.add('visible');
            document.body.classList.add('no-scroll');

            // Importante: No cerrar el menú principal aquí. El usuario desea que permanezca abierto detrás del aside.
        }

        /**
         * Maneja el clic en enlaces que no están disponibles.
         * Muestra un mensaje de "no disponible" y cierra los paneles.
         * @param {Event} e - El objeto de evento del clic.
         * @param {string} nombreSeccion - El nombre de la sección no disponible.
         */
        function manejarClickEnlaceNoDisponible(e, nombreSeccion) {
            e.preventDefault(); // Previene el comportamiento por defecto del enlace (scroll)
            mostrarCajaMensaje(`La sección de ${nombreSeccion} no está disponible por el momento. ¡Pronto tendremos novedades!`);
            cerrarTodosLosPaneles(true); // Cierra el menú y cualquier aside, incluyendo el overlay
        }

        // Event listeners para los botones de apertura y cierre
        if (botonCerrarMenu) {
            botonCerrarMenu.addEventListener('click', () => cerrarTodosLosPaneles(true));
        }
        if (capaSuperpuestaMenu) {
            capaSuperpuestaMenu.addEventListener('click', () => cerrarTodosLosPaneles(true));
        }
        // Los botones de cerrar dentro de cada aside y el botón "Cerrar [Sección]"
        // ahora llaman directamente a cerrarTodosLosPaneles(false) en el HTML.

        // Anima los elementos del menú al cargar para un efecto de entrada suave
        document.addEventListener('DOMContentLoaded', function() {
            const itemsMenu = document.querySelectorAll('#menuDeslizante li');
            itemsMenu.forEach((item, index) => {
                item.style.opacity = '0';
                item.style.transform = 'translateX(-20px)';
                
                setTimeout(() => {
                    item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                    item.style.opacity = '1';
                    item.style.transform = 'translateX(0)';
                }, 100 + (index * 100)); // Animación escalonada
            });

            // Add pulse animation to #botonImagenPerfil on page load
            const botonImagenPerfil = document.getElementById('botonImagenPerfil');
            if (botonImagenPerfil) {
                botonImagenPerfil.classList.add('animacion-pulso');
            }
            // Add pulse animation to #areaLogo on page load
            if (areaLogo) {
                areaLogo.classList.add('animacion-pulso');
            }
        });

        // Desplazamiento suave para los enlaces de navegación
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                const idObjetivo = this.getAttribute('href');
                
                // Si el enlace tiene un `onclick` y su `href` es solo "#",
                // significa que su propósito es abrir un aside o disparar una acción. Prevenimos el comportamiento por defecto.
                if (idObjetivo === "#" && this.onclick) {
                    e.preventDefault(); 
                    // Las funciones ya se llaman a través del `onclick` en el HTML (alternarPanelLateralDesdeNav o manejarClickEnlaceNoDisponible).
                } else if (idObjetivo.length > 1) { // Si es un ID de sección válido (no solo "#")
                    e.preventDefault(); 
                    const elementoObjetivo = document.querySelector(idObjetivo);
                    if (elementoObjetivo) {
                        elementoObjetivo.scrollIntoView({
                            behavior: 'smooth'
                        });
                    }
                    // Cierra el menú o cualquier panel lateral si está abierto, especialmente en móvil
                    // para enlaces de anclaje (e.g., #proyectos) para una navegación limpia.
                    const todosLosPanelesLaterales = [panelLateralPerfil, panelLateralNosotros, panelLateralBlog, panelLateralServicios, panelLateralTienda, panelLateralEquipo, panelLateralContacto, panelLateralFAQ, panelLateralPoliticas, panelLateralTerminos, panelLateralProyectos]; // Añadir el nuevo panel aquí
                    const algunPanelLateralActivo = todosLosPanelesLaterales.some(aside => aside && aside.classList.contains('activo-aside'));
                    if (window.innerWidth <= 767 && (menuDeslizante && menuDeslizante.classList.contains('activo')) || algunPanelLateralActivo) {
                        // En dispositivos móviles y si el menú o un aside están activos,
                        // la navegación por anclaje debería cerrar todo para una experiencia más limpia.
                        cerrarTodosLosPaneles(true); 
                    }
                }
            });
        });

        // Funciones de la Caja de Mensaje (Custom Modal)
        /**
         * Muestra una caja de mensaje personalizada con el mensaje dado.
         * @param {string} mensaje - El mensaje a mostrar.
         */
        function mostrarCajaMensaje(mensaje) {
            const cajaMensaje = document.getElementById('cajaMensaje');
            const textoMensaje = document.getElementById('textoMensaje');
            if (cajaMensaje && textoMensaje) {
                textoMensaje.textContent = mensaje;
                cajaMensaje.style.display = 'block'; // Muestra la caja de mensaje
            }
        }

        /**
         * Oculta la caja de mensaje personalizada.
         */
        function ocultarCajaMensaje() {
            const cajaMensaje = document.getElementById('cajaMensaje');
            if (cajaMensaje) {
                cajaMensaje.style.display = 'none'; // Oculta la caja de mensaje
            }
        }

        // JavaScript para la animación de figuras geométricas
        const lienzo = document.getElementById('animacionFondo');
        const ctx = lienzo ? lienzo.getContext('2d') : null; // Comprobación de nulidad para ctx
        let figuras = []; // Array para almacenar todas las figuras animadas
        let numeroFiguras; // Número inicial de figuras - ¡Ahora determinado por el tamaño de la pantalla!
        let intensidadBrillo = 4; // Intensidad inicial del brillo
        let ratonX = 0;
        let ratonY = 0;
        let ratonPresionado = false;
        let figuraSeleccionada = null; // Para almacenar la figura que se está arrastrando

        // Paleta de colores para las figuras (revertido a blanco y dorado)
        const coloresFiguras = [
            'rgba(255, 255, 255,',     // Blanco
            'rgba(184, 134, 11,',      // Dorado (color-accent-gold)
        ];

        /**
         * Redimensiona el lienzo para que ocupe el 100% del ancho y la altura de la ventana.
         * Ajusta el número de figuras según el tamaño de la pantalla (PC vs. Móvil).
         */
        function redimensionarLienzo() {
            if (lienzo) { // Asegurarse de que lienzo existe antes de usar sus propiedades
                lienzo.width = window.innerWidth;
                lienzo.height = window.innerHeight;

                // Ajustar el número de figuras basado en el ancho de la pantalla
                if (window.innerWidth <= 767) { // Consideramos móvil si el ancho es menor o igual a 767px
                    numeroFiguras = 15; // Set to 15 for mobile
                } else {
                    numeroFiguras = 50; // 50 para PC
                }
                inicializarFiguras(); // Vuelve a inicializar las figuras con el nuevo conteo
                actualizarEstadisticas(); // Actualiza las estadísticas mostradas
            }
        }

        // Clase para cada figura geométrica en la animación
        class Figura {
            constructor() {
                this.reiniciar(); // Inicializa las propiedades
            }

            /**
             * Devuelve un tipo de figura aleatorio.
             * @returns {string} - 'circulo', 'cuadrado', 'triangulo', o 'hexagono'.
             */
            obtenerTipoAleatorio() {
                const tipos = ['circulo', 'cuadrado', 'triangulo', 'hexagono'];
                return tipos[Math.floor(Math.random() * tipos.length)];
            }

            /**
             * Reinicia la posición, tamaño, velocidad y otras propiedades de la figura.
             */
            reiniciar() {
                if (lienzo) { // Asegurarse de que lienzo existe antes de usar sus propiedades
                    this.x = Math.random() * lienzo.width;
                    this.y = Math.random() * lienzo.height;
                } else {
                    this.x = 0;
                    this.y = 0;
                }
                // Aumenta el tamaño inicial de las figuras para que aparezcan "expandidas"
                this.tamano = Math.random() * 40 + 30; // Tamaño aleatorio entre 30 y 70 (antes 15 y 35)
                this.velocidadX = (Math.random() - 0.5) * 0.5; // Velocidad aleatoria entre -0.25 y 0.25 (más rápido)
                this.velocidadY = (Math.random() - 0.5) * 0.5;
                this.alfaObjetivo = 0.6 + Math.random() * 0.4; // Transparencia objetivo (0.6 a 1.0)
                this.alfa = this.alfaObjetivo; // Empieza con opacidad completa
                this.velocidadDesvanecimiento = 0.01 + Math.random() * 0.03; // Velocidad de desvanecimiento (para suavizar el retorno)
                this.tipo = this.obtenerTipoAleatorio();
                this.indiceColor = Math.floor(Math.random() * coloresFiguras.length);
                this.colorBase = coloresFiguras[this.indiceColor];
                this.rotacion = Math.random() * Math.PI * 2; // Rotación inicial aleatoria
                this.velocidadRotacion = (Math.random() - 0.5) * 0.002; // Velocidad de rotación aún más lenta
                this.conectado = false; // Bandera para las líneas de conexión
                // Nuevas propiedades para el pulso de brillo
                this.pulseOffset = Math.random() * Math.PI * 2; // Offset para que las figuras no pulsen en perfecta sincronía
                this.pulseSpeed = 0.001 + Math.random() * 0.003; // Velocidad del pulso de brillo (aún más lenta)
            }

            /**
             * Actualiza la posición, transparencia y maneja las interacciones de la figura.
             */
            actualizar() {
                // Movimiento con arrastre si está seleccionada
                if (figuraSeleccionada === this && ratonPresionado) {
                    this.x = ratonX;
                    this.y = ratonY;
                    // Aplica un ligero efecto de "tirón" para suavizar el arrastre
                    this.velocidadX = (ratonX - this.x) * 0.5; 
                    this.velocidadY = (ratonY - this.y) * 0.5;
                } else {
                    // Movimiento normal
                    this.x += this.velocidadX;
                    this.y += this.velocidadY;
                    this.rotacion += this.velocidadRotacion;
                    
                    // Interacción del ratón: las figuras son repelidas por el ratón
                    const dx = ratonX - this.x;
                    const dy = ratonY - this.y;
                    const distancia = Math.sqrt(dx * dx + dy * dy);
                    
                    if (distancia < 150) { // Si el ratón está cerca
                        const fuerza = (150 - distancia) / 150; // Repulsión más fuerte cuanto más cerca del ratón
                        this.velocidadX -= dx * 0.0001 * fuerza; // Repeler en X (fuerza aún más reducida)
                        this.velocidadY -= dy * 0.0001 * fuerza; // Repeler en Y (fuerza aún más reducida)
                    }
                    
                    // Limita la velocidad para evitar que las figuras se alejen demasiado rápido
                    const velocidad = Math.sqrt(this.velocidadX * this.velocidadX + this.velocidadY * this.velocidadY);
                    const velocidadMaxima = 2.0; // Velocidad máxima aumentada
                    if (velocidad > velocidadMaxima) {
                        this.velocidadX = (this.velocidadX / velocidad) * velocidadMaxima;
                        this.velocidadY = (this.velocidadY / velocidad) * velocidadMaxima;
                    }
                }

                // Lógica de pulso de brillo suave (sin parpadeo)
                const minAlfa = this.alfaObjetivo * 0.4; // Mínima opacidad (40% de la opacidad objetivo)
                const maxAlfa = this.alfaObjetivo;     // Máxima opacidad (la opacidad objetivo)
                
                // Usa una onda sinusoidal para hacer que la opacidad oscile suavemente entre minAlfa y maxAlfa
                // performance.now() proporciona un tiempo de alta resolución para una animación fluida
                // this.pulseOffset se usa para que las figuras no pulsen en perfecta sincronía
                this.alfa = minAlfa + (maxAlfa - minAlfa) * ((Math.sin(performance.now() * this.pulseSpeed + this.pulseOffset) + 1) / 2);

                // Asegúrate de que alfa se mantenga dentro del rango válido (0 a 1) por si acaso
                this.alfa = Math.min(Math.max(this.alfa, 0), 1);

                // Comprobaciones de límites (rebote en los bordes)
                if (lienzo) { // Asegurarse de que lienzo existe antes de usar sus propiedades
                    if (this.x < this.tamano) {
                        this.x = this.tamano;
                        this.velocidadX *= -0.8; // Invierte la dirección y pierde algo de velocidad
                    } else if (this.x > lienzo.width - this.tamano) {
                        this.x = lienzo.width - this.tamano;
                        this.velocidadX *= -0.8;
                    }
                    if (this.y < this.tamano) {
                        this.y = this.tamano;
                        this.velocidadY *= -0.8;
                    } else if (this.y > lienzo.height - this.tamano) {
                        this.y = lienzo.height - this.tamano;
                        this.velocidadY *= -0.8;
                    }
                }
            }

            /**
             * Dibuja la figura en el lienzo.
             * @param {CanvasRenderingContext2D} ctx - El contexto de renderizado del lienzo.
             */
            dibujar(ctx) {
                if (!ctx) return; // Salir si el contexto no está disponible

                ctx.save(); // Guarda el estado actual del lienzo
                ctx.translate(this.x, this.y); // Mueve el origen al centro de la figura
                ctx.rotate(this.rotacion); // Aplica la rotación

                const color = this.colorBase + this.alfa + ')'; // Aplica la transparencia actual

                ctx.fillStyle = color;
                ctx.shadowColor = color;
                ctx.shadowBlur = this.tamano * intensidadBrillo * 0.1; // Brillo dinámico basado en el tamaño y la intensidad

                ctx.beginPath();
                switch (this.tipo) {
                    case 'circulo':
                        ctx.arc(0, 0, this.tamano, 0, Math.PI * 2);
                        break;
                    case 'cuadrado':
                        ctx.rect(-this.tamano / 2, -this.tamano / 2, this.tamano, this.tamano);
                        break;
                    case 'triangulo':
                        const h = this.tamano * (Math.sqrt(3) / 2);
                        ctx.moveTo(0, -h / 2);
                        ctx.lineTo(this.tamano / 2, h / 2);
                        ctx.lineTo(-this.tamano / 2, h / 2);
                        ctx.closePath();
                        break;
                    case 'hexagono':
                        for (let i = 0; i < 6; i++) {
                            const angle = (Math.PI / 3) * i;
                            ctx.lineTo(this.tamano * Math.cos(angle), this.tamano * Math.sin(angle));
                        }
                        ctx.closePath();
                        break;
                }
                ctx.fill();
                ctx.restore(); // Restaura el estado del lienzo
            }
        }

        /**
         * Inicializa el array de figuras con nuevos objetos Figura.
         */
        function inicializarFiguras() {
            figuras = []; // Limpiar las figuras existentes
            for (let i = 0; i < numeroFiguras; i++) {
                figuras.push(new Figura());
            }
        }

        /**
         * Dibuja líneas de conexión entre figuras cercanas.
         * @param {Figura[]} figuras - Array de figuras.
         */
        function dibujarConexiones(figuras) {
            if (!ctx) return; // Salir si el contexto no está disponible

            ctx.lineWidth = 0.5; // Líneas delgadas
            for (let i = 0; i < figuras.length; i++) {
                for (let j = i + 1; j < figuras.length; j++) {
                    const figura1 = figuras[i];
                    const figura2 = figuras[j];
                    const distancia = Math.sqrt(Math.pow(figura1.x - figura2.x, 2) + Math.pow(figura1.y - figura2.y, 2));

                    if (distancia < 100) { // Conectar si las figuras están lo suficientemente cerca
                        const alfa = 0.5 - (distancia / 200); // Se desvanece con la distancia
                        ctx.strokeStyle = `rgba(184, 134, 11, ${alfa})`; // Líneas doradas sutiles
                        ctx.beginPath();
                        ctx.moveTo(figura1.x, figura1.y);
                        ctx.lineTo(figura2.x, figura2.y);
                        ctx.stroke();
                    }
                }
            }
        }

        /**
         * Bucle principal de la animación. Limpia el lienzo, actualiza y dibuja figuras, y dibuja conexiones.
         */
        function animar() {
            requestAnimationFrame(animar); // Repite la animación
            if (ctx && lienzo) { // Asegurarse de que ctx y lienzo existen
                ctx.clearRect(0, 0, lienzo.width, lienzo.height); // Limpia el lienzo
                dibujarConexiones(figuras); // Dibuja las conexiones primero para que las figuras estén encima
                figuras.forEach(figura => {
                    figura.actualizar();
                    figura.dibujar(ctx);
                });
            }
        }

        // Event Listeners para los Controles del Lienzo
        const btnAumentarFiguras = document.getElementById('btnAumentarFiguras');
        const btnReducirFiguras = document.getElementById('btnReducirFiguras');
        const btnAumentarIntensidad = document.getElementById('btnAumentarIntensidad');
        const btnReducirIntensidad = document.getElementById('btnReducirIntensidad');
        const estadisticasLienzo = document.getElementById('estadisticasLienzo');

        /**
         * Actualiza la visualización de las estadísticas del lienzo.
         */
        function actualizarEstadisticas() {
            if (estadisticasLienzo) { // Comprobación de nulidad para estadisticasLienzo
                estadisticasLienzo.textContent = `Figuras: ${numeroFiguras} | Brillo: ${intensidadBrillo}`;
            }
        }

        if (btnAumentarFiguras) {
            btnAumentarFiguras.addEventListener('click', () => {
                const maxFiguras = (window.innerWidth <= 767) ? 15 : 50; // Max 15 for mobile, 50 for PC
                const step = (window.innerWidth <= 767) ? 5 : 10; // Step 5 for mobile, 10 for PC

                if (numeroFiguras < maxFiguras) {
                    numeroFiguras += step;
                    if (numeroFiguras > maxFiguras) numeroFiguras = maxFiguras;
                    inicializarFiguras();
                    actualizarEstadisticas();
                } else {
                    mostrarCajaMensaje(`Máximo de figuras alcanzado (${maxFiguras}).`);
                }
            });
        }

        if (btnReducirFiguras) {
            btnReducirFiguras.addEventListener('click', () => {
                const minFiguras = 5; // Minimum 5 figures for all devices
                const step = (window.innerWidth <= 767) ? 5 : 10; // Step 5 for mobile, 10 for PC

                if (numeroFiguras > minFiguras) {
                    numeroFiguras -= step;
                    if (numeroFiguras < minFiguras) numeroFiguras = minFiguras;
                    inicializarFiguras();
                    actualizarEstadisticas();
                } else {
                    mostrarCajaMensaje("Mínimo de figuras alcanzado (5).");
                }
            });
        }

        if (btnAumentarIntensidad) {
            btnAumentarIntensidad.addEventListener('click', () => {
                if (intensidadBrillo < 10) { // Límite máximo de brillo
                    intensidadBrillo += 1;
                    actualizarEstadisticas();
                } else {
                    mostrarCajaMensaje("Máximo de brillo alcanzado (10).");
                }
            });
        }

        if (btnReducirIntensidad) {
            btnReducirIntensidad.addEventListener('click', () => {
                if (intensidadBrillo > 1) { // Límite mínimo de brillo
                    intensidadBrillo -= 1;
                    actualizarEstadisticas();
                } else {
                    mostrarCajaMensaje("Mínimo de brillo alcanzado (1).");
                }
            });
        }

        // Interacción del ratón para arrastrar figuras
        if (lienzo) { // Comprobación de nulidad para lienzo
            lienzo.addEventListener('mousedown', (e) => {
                ratonPresionado = true;
                const rect = lienzo.getBoundingClientRect();
                ratonX = e.clientX - rect.left;
                ratonY = e.clientY - rect.top;

                // Comprueba si se hace clic en alguna figura
                for (let i = figuras.length - 1; i >= 0; i--) {
                    const figura = figuras[i];
                    const dist = Math.sqrt(Math.pow(ratonX - figura.x, 2) + Math.pow(ratonY - figura.y, 2));
                    if (dist < figura.tamano) { // Si el clic está dentro del radio de la figura
                        figuraSeleccionada = figura;
                        break;
                    }
                }
            });

            // Usar `e.clientX` y `e.clientY` directamente para `mousemove`
            lienzo.addEventListener('mousemove', (e) => {
                const rect = lienzo.getBoundingClientRect();
                ratonX = e.clientX - rect.left;
                ratonY = e.clientY - rect.top;
            });

            lienzo.addEventListener('mouseup', () => {
                ratonPresionado = false;
                figuraSeleccionada = null; // Libera la figura seleccionada
            });

            // Eventos táctiles para arrastrar figuras en dispositivos móviles
            lienzo.addEventListener('touchstart', (e) => {
                ratonPresionado = true;
                const rect = lienzo.getBoundingClientRect();
                ratonX = e.touches[0].clientX - rect.left;
                ratonY = e.touches[0].clientY - rect.top;

                for (let i = figuras.length - 1; i >= 0; i--) {
                    const figura = figuras[i];
                    const dist = Math.sqrt(Math.pow(ratonX - figura.x, 2) + Math.pow(ratonY - figura.y, 2));
                    if (dist < figura.tamano * 2) { // Aumenta el tamaño del objetivo táctil
                        figuraSeleccionada = figura;
                        break;
                    }
                }
                e.preventDefault(); // Evita el desplazamiento en el toque
            }, { passive: false });

            lienzo.addEventListener('touchmove', (e) => {
                const rect = lienzo.getBoundingClientRect();
                ratonX = e.touches[0].clientX - rect.left;
                ratonY = e.touches[0].clientY - rect.top;
                e.preventDefault(); // Evita el desplazamiento en el toque
            }, { passive: false });

            lienzo.addEventListener('touchend', () => {
                ratonPresionado = false;
                figuraSeleccionada = null;
            });
        }

        // Function to animate skill bars
        function animarBarrasHabilidad() {
            const barrasHabilidad = document.querySelectorAll('#panelLateralPerfil .barra-habilidad-relleno');
            barrasHabilidad.forEach((bar, index) => {
                // Reset width to 0 before animating to ensure re-animation on subsequent opens
                bar.style.width = '0%';
                // Use a small delay to allow the browser to render the 0% width before animating
                setTimeout(() => {
                    // Set width to 100% to ensure full animation
                    bar.style.width = '100%';
                }, 50 * (index + 1)); // Staggered animation
            });
        }

        // Function to reset skill bars (when closing the aside)
        function restablecerBarrasHabilidad() {
            const barrasHabilidad = document.querySelectorAll('#panelLateralPerfil .barra-habilidad-relleno');
            barrasHabilidad.forEach(bar => {
                bar.style.width = '0%';
            });
        }

        // New elements for the floating social bubble
        const botonPrincipalFlotante = document.getElementById('botonPrincipalFlotante');
        const enlacesSocialesFlotantes = document.getElementById('enlacesSocialesFlotantes');
        const contenedorBurbujaPrincipal = document.getElementById('contenedor-burbuja-principal');

        /**
         * Abre o cierra la burbuja social flotante con animaciones escalonadas.
         */
        function alternarBurbujaSocial() {
            const iconos = enlacesSocialesFlotantes.querySelectorAll('.icono-social-flotante');
            // Eliminado: const iconoPrincipal = botonPrincipalFlotante.querySelector('svg path');

            if (enlacesSocialesFlotantes.classList.contains('activo')) {
                // ESTÁ ABIERTA -> CERRAR
                // Aplicar retraso inverso para el cierre escalonado
                iconos.forEach((icono, index) => {
                    // El primer icono en el DOM (el de más abajo en la burbuja) debe cerrarse el último en la animación inversa
                    // Por lo tanto, el que está al principio del array (index 0) tiene el mayor delay inverso.
                    const reverseIndex = iconos.length - 1 - index;
                    icono.style.transitionDelay = `${reverseIndex * 0.05}s`;
                    icono.style.transform = 'scale(0)';
                    icono.style.opacity = '0';
                });

                // Remover la clase 'activo' del contenedor después de un pequeño retraso para permitir que los iconos empiecen su animación inversa
                // Este retraso debe ser suficiente para que el último icono comience a cerrarse
                setTimeout(() => {
                    enlacesSocialesFlotantes.classList.remove('activo');
                    // Resetear los delays de transición para la próxima apertura
                    iconos.forEach(icono => {
                        icono.style.transitionDelay = ''; // Borrar el estilo inline
                    });
                    // Eliminado: Volver al icono de 'burbuja de chat'
                    // Eliminado: iconoPrincipal.setAttribute('d', 'M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM8 14H6v-2h2v2zm0-3H6V9h2v2zm0-3H6V6h2v2zm6 6h-2v-2h2v2zm0-3h-2V9h2v2zm0-3h-2V6h2v2zm6 6h-2v-2h2v2zm0-3h-2V9h2v2zm0-3h-2V6h2v2z');

                }, 200); // Pequeño retraso para que las animaciones de los iconos comiencen.
               
            } else {
                // ESTÁ CERRADA -> ABRIR
                // Añadir la clase 'activo' para que el contenedor se abra
                enlacesSocialesFlotantes.classList.add('activo');

                // Aplicar retraso escalonado para la apertura
                iconos.forEach((icono, index) => {
                    icono.style.transitionDelay = `${index * 0.05}s`;
                    icono.style.transform = 'scale(1)'; // Asegurar que están escalados a 1
                    icono.style.opacity = '1'; // Asegurar que tienen opacidad completa
                });

                // Eliminado: Cambiar a icono de 'X' o 'cerrar'
                // Eliminado: iconoPrincipal.setAttribute('d', 'M6 18L18 6M6 6l12 12');
            }
        }

        // Listener para el botón principal flotante
        if (botonPrincipalFlotante) {
            botonPrincipalFlotante.addEventListener('click', (event) => {
                event.stopPropagation(); // Evita que el clic se propague al documento
                alternarBurbujaSocial();
            });
        }

        // Global click listener para cerrar la burbuja social si se hace clic fuera
        document.addEventListener('click', function(event) {
            if (contenedorBurbujaPrincipal) {
                const isClickInsideBubbleOrButton = contenedorBurbujaPrincipal.contains(event.target);
                // Si la burbuja social está activa y el clic NO fue dentro del contenedor principal de la burbuja
                if (enlacesSocialesFlotantes.classList.contains('activo') && !isClickInsideBubbleOrButton) {
                    alternarBurbujaSocial(); // Llamar a alternarBurbujaSocial para que gestione el cierre suave
                }
            }
        });

        // Blog Modal JavaScript
        const blogModal = document.getElementById('blogModal');
        const blogModalImage = document.getElementById('blogModalImage');
        const blogModalTitle = document.getElementById('blogModalTitle');
        const blogModalContent = document.getElementById('blogModalContent');
        const blogEntries = document.querySelectorAll('.entrada-blog'); // Get all blog entry elements

        // Function to display the blog modal
        function mostrarBlogModal(title, imageUrl, content) {
            blogModalImage.src = imageUrl;
            blogModalTitle.textContent = title;
            blogModalContent.textContent = content; // Using textContent for plain text
            blogModal.style.display = 'block';
            document.body.classList.add('no-scroll'); // Disable scroll
        }

        // Function to hide the blog modal
        function ocultarBlogModal() {
            blogModal.style.display = 'none';
            document.body.classList.remove('no-scroll'); // Enable scroll
        }

        // Add click event listeners to each blog entry
        blogEntries.forEach(entry => {
            entry.addEventListener('click', () => {
                const title = entry.dataset.title;
                const imageUrl = entry.dataset.imageSrc;
                const fullContent = entry.dataset.fullContent;
                mostrarBlogModal(title, imageUrl, fullContent);
            });
        });


        // Inicializar y comenzar la animación cuando la ventana carga
        window.onload = function () {
            redimensionarLienzo(); // Establece el tamaño inicial del lienzo y el número de figuras
            // inicializarFiguras(); // Ya se llama dentro de redimensionarLienzo
            actualizarEstadisticas(); // Actualiza la visualización de las estadísticas
            animar(); // Inicia el bucle de animación
        }

        // Ajusta el tamaño del lienzo al redimensionar la ventana
        window.addEventListener('resize', () => {
            redimensionarLienzo(); // Vuelve a calcular el número de figuras y las reinicializa
            // Las figuras continuarán moviéndose dentro de los nuevos límites
        });