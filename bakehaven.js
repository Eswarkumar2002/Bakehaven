
document.addEventListener("DOMContentLoaded", function () {
    const themeToggle = document.getElementById("themeToggle");
    const rtlToggle = document.getElementById("rtlToggle");
    const menuToggle = document.getElementById("menuToggle");
    const navbar = document.getElementById("navbar");
    const yearElement = document.getElementById("year");


    // =========================
    // FOOTER YEAR
    // =========================

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // =========================
    // DARK / LIGHT THEME
    // =========================

    const savedTheme = localStorage.getItem("bakehaven-theme");

    document.body.classList.toggle(
        "dark-theme",
        savedTheme === "dark"
    );

    function updateThemeButton() {
        if (!themeToggle) return;

        const isDark = document.body.classList.contains("dark-theme");

        themeToggle.innerHTML = isDark
            ? '<i class="bi bi-sun-fill"></i>'
            : '<i class="bi bi-moon-fill"></i>';

        themeToggle.setAttribute(
            "aria-label",
            isDark ? "Switch to light theme" : "Switch to dark theme"
        );
    }

    updateThemeButton();

    if (themeToggle) {
        themeToggle.addEventListener("click", function () {

            const isDark = document.body.classList.toggle("dark-theme");

            localStorage.setItem(
                "bakehaven-theme",
                isDark ? "dark" : "light"
            );

            updateThemeButton();
        });
    }


    // =========================
    // RTL / LTR LAYOUT
    // =========================

    const savedDirection =
        localStorage.getItem("bakehaven-direction") || "ltr";

    document.documentElement.dir = savedDirection;

    document.body.classList.toggle(
        "rtl-layout",
        savedDirection === "rtl"
    );

    function updateDirectionButton() {
    if (!rtlToggle) return;

    rtlToggle.innerHTML =
        '<i class="bi bi-arrow-left-right"></i>';

    rtlToggle.setAttribute(
        "aria-label",
        document.body.classList.contains("rtl-layout")
            ? "Switch to left-to-right layout"
            : "Switch to right-to-left layout"
    );
}

    updateDirectionButton();

    if (rtlToggle) {
        rtlToggle.addEventListener("click", function () {

            const isRTL =
                document.body.classList.toggle("rtl-layout");

            const direction = isRTL ? "rtl" : "ltr";

            document.documentElement.dir = direction;

            localStorage.setItem(
                "bakehaven-direction",
                direction
            );

            updateDirectionButton();
        });
    }


    // =========================
    // MOBILE NAVIGATION
    // =========================

    function closeMenu() {
        if (!navbar || !menuToggle) return;

        navbar.classList.remove("show");

        menuToggle.innerHTML = '<i class="bi bi-list"></i>';

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );
    }

    function openMenu() {
        if (!navbar || !menuToggle) return;

        navbar.classList.add("show");

        menuToggle.innerHTML = '<i class="bi bi-x-lg"></i>';

        menuToggle.setAttribute("aria-expanded", "true");

        menuToggle.setAttribute(
            "aria-label",
            "Close navigation menu"
        );
    }

    if (navbar && menuToggle) {

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.innerHTML = '<i class="bi bi-list"></i>';

        menuToggle.addEventListener("click", function (event) {

            event.stopPropagation();

            if (navbar.classList.contains("show")) {
                closeMenu();
            } else {
                openMenu();
            }
        });


        // Close menu after clicking navigation links

        navbar.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", closeMenu);

        });


        // Close menu when clicking outside

        document.addEventListener("click", function (event) {

            if (
                !navbar.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                closeMenu();
            }
        });


        // Close menu with Escape

        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {
                closeMenu();
            }
        });


        // Close menu when switching to desktop

        window.addEventListener("resize", function () {

            if (window.innerWidth > 780) {
                closeMenu();
            }
        });
    }


    // =========================
    // BLOG NEWSLETTER
    // =========================

    const newsletterForm =
        document.getElementById("newsletterForm");

    const newsletterEmail =
        document.getElementById("newsletterEmail");

    const newsletterMessage =
        document.getElementById("newsletterMessage");

    if (newsletterForm) {

        newsletterForm.addEventListener("submit", function (event) {

            event.preventDefault();

            if (!newsletterEmail || !newsletterMessage) return;

            const email = newsletterEmail.value.trim();

            if (!email) {
                newsletterMessage.textContent =
                    "Please enter your email address.";
                return;
            }

            if (!newsletterEmail.checkValidity()) {
                newsletterMessage.textContent =
                    "Please enter a valid email address.";
                return;
            }

            newsletterMessage.textContent =
                "Thank you for subscribing!";

            newsletterForm.reset();
        });
    }


    // =========================
    // CONTACT FORM
    // =========================

    const contactForm =
        document.getElementById("contactForm");

    const formMessage =
        document.getElementById("formMessage");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name =
                document.getElementById("name")?.value.trim();

            const email =
                document.getElementById("email")?.value.trim();

            const subject =
                document.getElementById("subject")?.value.trim();

            const reason =
                document.getElementById("reason")?.value;

            const message =
                document.getElementById("message")?.value.trim();

            if (
                !name ||
                !email ||
                !subject ||
                !reason ||
                !message
            ) {
                if (formMessage) {
                    formMessage.textContent =
                        "Please fill in all fields.";
                }
                return;
            }

            if (formMessage) {
                formMessage.textContent =
                    "Thank you, " + name +
                    "! Your message has been submitted successfully. (Demo only)";
            }

            contactForm.reset();
        });
    }


    // =========================
    // GENERIC DEMO FORMS
    // =========================

    document.querySelectorAll("[data-demo-form]").forEach(function (form) {

        if (
            form.id === "newsletterForm" ||
            form.id === "contactForm"
        ) {
            return;
        }

        form.addEventListener("submit", function (event) {

            event.preventDefault();

            alert(
                "Thank you! Your form has been submitted. (Demo only)"
            );

            form.reset();
        });
    });

    // =========================
    // ORDER FORM
    // =========================

    const orderForm = document.getElementById("orderForm");

    if (orderForm) {

        const orderType = document.getElementById("orderType");
        const regularFields = document.getElementById("regularFields");
        const customFields = document.getElementById("customFields");
        const productName = document.getElementById("productName");
        const pickupDate = document.getElementById("pickupDate");
        const orderMessage = document.getElementById("orderMessage");


        // =========================
        // DISABLE PAST DATES
        // =========================

        const today = new Date();

        const year = today.getFullYear();

        const month = String(
            today.getMonth() + 1
        ).padStart(2, "0");

        const day = String(
            today.getDate()
        ).padStart(2, "0");

        pickupDate.min = `${year}-${month}-${day}`;


        // =========================
        // SHOW ORDER TYPE FIELDS
        // =========================

        function updateOrderFields() {

            const isCustom = orderType.value === "custom";

            regularFields.hidden = isCustom;
            customFields.hidden = !isCustom;

            regularFields
                .querySelectorAll("input, select")
                .forEach(function (field) {

                    field.disabled = isCustom;

                });

            customFields
                .querySelectorAll("input, select")
                .forEach(function (field) {

                    field.disabled = !isCustom;

                });

            orderMessage.textContent = "";

        }

        orderType.addEventListener("change", updateOrderFields);


        // =========================
        // ORDER OPTION BUTTONS
        // =========================

        document.querySelectorAll("[data-order-type]")
            .forEach(function (button) {

                button.addEventListener("click", function () {

                    orderType.value = button.dataset.orderType;

                    updateOrderFields();

                    document.getElementById("order-request")
                        .scrollIntoView({
                            behavior: "smooth"
                        });

                });

            });


        // =========================
        // SELECT PRODUCT FROM URL
        // =========================

        const params = new URLSearchParams(
            window.location.search
        );

        const selectedProduct = params.get("product");
        const selectedType = params.get("type");

        if (selectedType === "custom") {

            orderType.value = "custom";

        } else if (selectedProduct) {

            const productExists = Array.from(
                productName.options
            ).some(function (option) {

                return option.value === selectedProduct;

            });

            if (productExists) {

                orderType.value = "regular";
                productName.value = selectedProduct;

            }

        }

        updateOrderFields();


        // =========================
        // SUBMIT ORDER FORM
        // =========================

        orderForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const customerName = document
                .getElementById("customerName")
                .value.trim();

            const customerPhone = document
                .getElementById("customerPhone")
                .value.trim();

            if (customerName === "") {

                orderMessage.textContent =
                    "Please enter your full name.";

                return;

            }

            if (!/^[0-9]{10}$/.test(customerPhone)) {

                orderMessage.textContent =
                    "Please enter a valid 10-digit phone number.";

                return;

            }

            if (pickupDate.value < pickupDate.min) {

                orderMessage.textContent =
                    "Please select a valid pickup date.";

                return;

            }

            let orderDetails;

            if (orderType.value === "custom") {

                const flavour = document
                    .getElementById("cakeFlavour").value;

                const weight = document
                    .getElementById("cakeWeight").value;

                orderDetails = weight + " " + flavour +
                    " Custom Cake";

            } else {

                const quantity = document
                    .getElementById("productQuantity").value;

                orderDetails = quantity + " × " +
                    productName.value;

            }

            const successMessage =
                "Thank you, " + customerName +
                "! Your request for " + orderDetails +
                " has been prepared successfully.";

            orderForm.reset();

            updateOrderFields();

            orderMessage.textContent = successMessage;

        });

    }
    /* =========================================
   HOME DROPDOWN
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const homeOptions =
        document.querySelectorAll(".home-options");

    document.addEventListener("click", function (event) {

        homeOptions.forEach(function (dropdown) {

            if (!dropdown.contains(event.target)) {
                dropdown.removeAttribute("open");
            }

        });

    });

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            homeOptions.forEach(function (dropdown) {

                dropdown.removeAttribute("open");

            });

        }

    });

});


});
