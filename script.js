// =========================================================
// RITOS Y TIPOS DE AGUA EN EL CERRO KALLAMI
// CONTROL DE NAVEGACIÓN Y ELEMENTOS INTERACTIVOS
// =========================================================

document.addEventListener("DOMContentLoaded", () => {

    // -----------------------------------------------------
    // ELEMENTOS DEL DOM
    // -----------------------------------------------------

    const burger = document.querySelector(".burger");
    const nav = document.querySelector(".nav-links");
    const navLinks = document.querySelectorAll(".nav-links li");

    const tabLinks = document.querySelectorAll(".tab-link");
    const tabContents = document.querySelectorAll(".tab-content");


    // -----------------------------------------------------
    // CAMBIO DE PESTAÑAS
    // -----------------------------------------------------

    const openTab = (event, tabId) => {

        event.preventDefault();

        // Ocultar todas las pestañas
        tabContents.forEach(content => {
            content.classList.remove("active");
        });


        // Quitar estado activo de navegación
        tabLinks.forEach(link => {
            link.classList.remove("active");
        });


        // Mostrar la pestaña seleccionada
        const selectedTab = document.getElementById(tabId);

        if (selectedTab) {
            selectedTab.classList.add("active");
        }


        // Activar enlace seleccionado
        event.currentTarget.classList.add("active");


        // Cerrar menú móvil
        if (
            nav &&
            nav.classList.contains("nav-active")
        ) {

            nav.classList.remove("nav-active");

            if (burger) {
                burger.classList.remove("toggle");
            }

        }


        // Volver al inicio
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    };


    // -----------------------------------------------------
    // MENÚ RESPONSIVO
    // -----------------------------------------------------

    if (burger && nav) {

        burger.addEventListener("click", () => {

            nav.classList.toggle("nav-active");

            burger.classList.toggle("toggle");


            // Animación escalonada
            navLinks.forEach((link, index) => {

                if (nav.classList.contains("nav-active")) {

                    link.style.animation =
                        `navLinkFade 0.4s ease forwards ${index * 0.08 + 0.15}s`;

                } else {

                    link.style.animation = "";

                }

            });

        });

    }


    // -----------------------------------------------------
    // CERRAR MENÚ AL HACER CLICK EN UN LINK
    // -----------------------------------------------------

    tabLinks.forEach(link => {

        link.addEventListener("click", () => {

            if (nav && nav.classList.contains("nav-active")) {

                nav.classList.remove("nav-active");

                if (burger) {
                    burger.classList.remove("toggle");
                }

            }

        });

    });


    // -----------------------------------------------------
    // DESPLEGABLES DE IA
    // -----------------------------------------------------

    const collapsibleTriggers =
        document.querySelectorAll(".collapsible-trigger");


    collapsibleTriggers.forEach(trigger => {

        trigger.addEventListener("click", () => {

            const content =
                trigger.nextElementSibling;


            // Estado actual
            const isOpen =
                content.classList.contains("active");


            // Cerrar todos
            document
                .querySelectorAll(".collapsible-content")
                .forEach(item => {

                    item.classList.remove("active");

                });


            document
                .querySelectorAll(".collapsible-trigger")
                .forEach(button => {

                    button.classList.remove("active");

                });


            // Abrir seleccionado
            if (!isOpen) {

                content.classList.add("active");

                trigger.classList.add("active");

            }

        });

    });


    // -----------------------------------------------------
    // EXPONER FUNCIONES PARA EL HTML
    // -----------------------------------------------------

    window.openTab = openTab;

});