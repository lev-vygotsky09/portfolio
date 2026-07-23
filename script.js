document.addEventListener("DOMContentLoaded", function () {
    const themeToggle = document.getElementById("themeToggle");
    const backToTop = document.getElementById("backToTop");
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.querySelector(".nav-links");

    function refreshIcons() {
        if (typeof lucide !== "undefined") {
            lucide.createIcons();
        }
    }

    /* Dark and light mode */

    if (themeToggle) {
        const savedTheme = localStorage.getItem("portfolio-theme");

        if (savedTheme === "dark") {
            document.body.classList.add("dark-mode");
            themeToggle.textContent = "☀";
        } else {
            themeToggle.textContent = "☾";
        }

        themeToggle.addEventListener("click", function () {
            document.body.classList.toggle("dark-mode");

            const isDarkMode =
                document.body.classList.contains("dark-mode");

            themeToggle.textContent = isDarkMode ? "☀" : "☾";

            localStorage.setItem(
                "portfolio-theme",
                isDarkMode ? "dark" : "light"
            );
        });
    }

    /* Back to top */

    if (backToTop) {
        backToTop.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    /* Mobile navigation */

    if (menuToggle && navLinks) {
        function updateMenuIcon(isOpen) {
            menuToggle.innerHTML = isOpen
                ? '<i data-lucide="x"></i>'
                : '<i data-lucide="menu"></i>';

            refreshIcons();
        }

        function closeMenu() {
            navLinks.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
            updateMenuIcon(false);
        }

        menuToggle.addEventListener("click", function (event) {
            event.stopPropagation();

            const isOpen = navLinks.classList.toggle("open");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            updateMenuIcon(isOpen);
        });

        navLinks.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("click", function (event) {
            const clickedOutside =
                !navLinks.contains(event.target) &&
                !menuToggle.contains(event.target);

            if (clickedOutside) {
                closeMenu();
            }
        });

        window.addEventListener("resize", function () {
            if (window.innerWidth > 900) {
                closeMenu();
            }
        });
    }

    refreshIcons();
});
