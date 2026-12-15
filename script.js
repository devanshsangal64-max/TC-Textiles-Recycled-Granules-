// TC Polymers - script.js
document.addEventListener("DOMContentLoaded", function () {
    // 1. Mobile menu open and close
    const menuToggle = document.querySelector("#menu-toggle");
    const navLinks = document.querySelector("#nav-links");
    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("open");
    });

    // 2. Back to top button appears after scrolling down
    const toTop = document.querySelector("#to-top");
    toTop.addEventListener("click", function () {
        window.scrollTo(0, 0);
    });

    // 3. Sections fade in when they come into view
    const blocks = document.querySelectorAll(".section .container, .band .container, .cta-band .container");
    for (const block of blocks) {
        block.classList.add("reveal");
    }
    function showBlocks() {
        for (const block of blocks) {
            if (block.getBoundingClientRect().top < window.innerHeight - 60) {
                block.classList.add("visible");
            }
        }
    }
    window.addEventListener("scroll", function () {
        if (window.scrollY > 300) {
            toTop.classList.add("show");
        } else {
            toTop.classList.remove("show");
        }
        showBlocks();
    });
    showBlocks();

    // 4. Colour picker on the home page
    const pickerImg = document.querySelector("#picker-img");
    if (pickerImg) {
        const pickerName = document.querySelector("#picker-name");
        const pickerBtn = document.querySelector("#picker-btn");
        const chips = document.querySelectorAll(".chip");
        for (const chip of chips) {
            chip.addEventListener("click", function () {
                const name = chip.getAttribute("data-name");
                for (const other of chips) {
                    other.classList.remove("active");
                }
                chip.classList.add("active");
                pickerImg.setAttribute("src", `images/${chip.getAttribute("data-img")}.jpg`);
                pickerImg.setAttribute("alt", `${name} granules`);
                pickerName.textContent = name;
              const colourHindi = { "Blue": "नीला", "Black": "काला", "Grey": "ग्रे", "Light grey": "हल्का ग्रे", "Olive grey": "ऑलिव ग्रे" };
                const message = language === "hi"
                    ? `नमस्ते T. C. Textiles, मुझे ${colourHindi[name]} rPP raffia granules (दाने) का सैंपल चाहिए।`
                    : `Hello T. C. Textiles, I would like a sample of the ${name.toLowerCase()} rPP raffia granules.`;
                pickerBtn.setAttribute("href", `https://wa.me/917017065227?text=${encodeURIComponent(message)}`);
            });
        }
    }

    // 5. Hindi / English button (uses the free Google Translate script)
    const langBtn = document.querySelector("#lang-btn");
    let language = "en";
    try {
        language = localStorage.getItem("lang");
    } catch (error) {
        language = null;
    }
    if (!language) {
        // First visit: use Hindi if the visitor's browser is set to Hindi
        language = navigator.language && navigator.language.indexOf("hi") === 0 ? "hi" : "en";
    }

    function setLanguage(value) {
        const past = "expires=Thu, 01 Jan 1970 00:00:00 GMT";
        if (value === "hi") {
            document.cookie = "googtrans=/en/hi; path=/";
            document.cookie = `googtrans=/en/hi; path=/; domain=${location.hostname}`;
        } else {
            document.cookie = `googtrans=; ${past}; path=/`;
            document.cookie = `googtrans=; ${past}; path=/; domain=${location.hostname}`;
        }
    }

    setLanguage(language);
    if (language === "hi") {
        langBtn.textContent = "English";
        const box = document.createElement("div");
        box.id = "google_translate_element";
        box.className = "translate-box";
        document.body.append(box);
        window.googleTranslateElementInit = function () {
            new google.translate.TranslateElement({ pageLanguage: "en", includedLanguages: "hi,en" }, "google_translate_element");
        };
        const translateScript = document.createElement("script");
        translateScript.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
        document.body.append(translateScript);
    }

    langBtn.addEventListener("click", function () {
        const next = language === "hi" ? "en" : "hi";
        try {
            localStorage.setItem("lang", next);
        } catch (error) {
            // storage not available, the cookie below still works
        }
        setLanguage(next);
        location.reload();
    });
    
    // 6. WhatsApp messages go in Hindi when the site is in Hindi
    if (language === "hi") {
        const hindiMessages = {
            "Hello T. C. Textiles, I would like to enquire about your rPP raffia grade granules.": "नमस्ते T. C. Textiles, मुझे आपके rPP raffia grade granules (दाने) के बारे में जानकारी चाहिए।",
            "Hello T. C. Textiles, I would like to request a sample of your rPP raffia grade granules.": "नमस्ते T. C. Textiles, मुझे आपके rPP raffia grade granules (दाने) का सैंपल चाहिए।",
            "Hello T. C. Textiles, please share the price and supply details for rPP raffia grade granules.": "नमस्ते T. C. Textiles, कृपया rPP raffia grade granules (दाने) का रेट और सप्लाई की जानकारी भेजें।",
            "Hello T. C. Textiles, I would like a sample of the blue rPP raffia granules.": "नमस्ते T. C. Textiles, मुझे नीला rPP raffia granules (दाने) का सैंपल चाहिए।",
            "Hello T. C. Textiles, I would like a sample of the black rPP raffia granules.": "नमस्ते T. C. Textiles, मुझे काला rPP raffia granules (दाने) का सैंपल चाहिए।",
            "Hello T. C. Textiles, I would like a sample of the light grey rPP raffia granules.": "नमस्ते T. C. Textiles, मुझे हल्का ग्रे rPP raffia granules (दाने) का सैंपल चाहिए।",
            "Hello T. C. Textiles, I would like a sample of the grey rPP raffia granules.": "नमस्ते T. C. Textiles, मुझे ग्रे rPP raffia granules (दाने) का सैंपल चाहिए।",
            "Hello T. C. Textiles, I would like a sample of the olive grey rPP raffia granules.": "नमस्ते T. C. Textiles, मुझे ऑलिव ग्रे rPP raffia granules (दाने) का सैंपल चाहिए।",
            "Hello T. C. Textiles, I would like to know about the mixed colour rPP raffia granules.": "नमस्ते T. C. Textiles, मुझे मिक्स कलर rPP raffia granules (दाने) के बारे में जानकारी चाहिए।",
            "Hello T. C. Textiles, I need help choosing a colour of rPP raffia granules.": "नमस्ते T. C. Textiles, मुझे rPP raffia granules के लिए सही रंग चुनने में मदद चाहिए।"
        };
        const whatsappLinks = document.querySelectorAll('a[href^="https://wa.me/"]');
        for (const link of whatsappLinks) {
            const parts = link.getAttribute("href").split("?text=");
            const hindi = hindiMessages[decodeURIComponent(parts[1])];
            if (hindi) {
                link.setAttribute("href", `${parts[0]}?text=${encodeURIComponent(hindi)}`);
            }
        }
    }
});
