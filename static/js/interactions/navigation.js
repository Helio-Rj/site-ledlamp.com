
/* =========================================
   LEDLAMP — NAVEGAÇÃO RESPONSIVA
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.querySelector("#site-menu-toggle");
    const headerContent = document.querySelector("#site-header-content");

    if (!menuToggle || !headerContent) {
        return;
    }

    function openMenu() {
        headerContent.classList.add("is-open");
        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "Fechar menu");
    }

    function closeMenu() {
        headerContent.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menu");
    }

    function toggleMenu() {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";

        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }
    }

    // Abre e fecha pelo botão
    menuToggle.addEventListener("click", toggleMenu);

    // Fecha ao selecionar um link
    headerContent.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    // Fecha ao pressionar Escape
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMenu();
            menuToggle.focus();
        }
    });

    // Fecha o menu ao voltar para a versão desktop
    window.addEventListener("resize", () => {
        if (window.innerWidth > 900) {
            closeMenu();
        }
    });
});
