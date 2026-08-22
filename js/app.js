// =========================================================
// CosmoConvert
// App & UI
// =========================================================

document.addEventListener("DOMContentLoaded", () => {

    /*
    ---------------------------------------------------------
    SCROLL REVEAL
    ---------------------------------------------------------
    */

    const revealElements =
        document.querySelectorAll(".reveal");

    if (revealElements.length) {

        const revealObserver =
            new IntersectionObserver(
                (entries, observer) => {

                    entries.forEach((entry) => {

                        if (!entry.isIntersecting) {
                            return;
                        }

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    });

                },
                {
                    threshold: 0.12,
                    rootMargin: "0px 0px -40px 0px"
                }
            );


        revealElements.forEach((element) => {
            revealObserver.observe(element);
        });

    }


    /*
    ---------------------------------------------------------
    SEARCH ELEMENTS
    ---------------------------------------------------------
    */

    const searchInput =
        document.querySelector(".hero-search input");

    const searchButton =
        document.querySelector(
            '.nav-icon[aria-label="Search"]'
        );


    if (!searchInput) {
        return;
    }


    /*
    ---------------------------------------------------------
    TOOL DATABASE
    ---------------------------------------------------------
    */

    const tools = [

        {
            name: "Length Converter",
            keywords: "length distance meter kilometer mile foot inch",
            url: "tools/length.html"
        },

        {
            name: "Area Converter",
            keywords: "area square meter hectare acre",
            url: "tools/area.html"
        },

        {
            name: "Mass Converter",
            keywords: "mass weight kilogram gram pound ounce",
            url: "tools/mass.html"
        },

        {
            name: "Speed Converter",
            keywords: "speed kmh mph knots",
            url: "tools/speed.html"
        },

        {
            name: "Temperature Converter",
            keywords: "temperature celsius fahrenheit kelvin",
            url: "tools/temperature.html"
        },

        {
            name: "Data Converter",
            keywords: "data storage byte kilobyte megabyte gigabyte terabyte",
            url: "tools/data.html"
        },

        {
            name: "Currency Converter",
            keywords: "currency euro dollar pound yen exchange",
            url: "tools/currency.html"
        },

        {
            name: "Crypto Converter",
            keywords: "crypto cryptocurrency bitcoin ethereum btc eth",
            url: "tools/crypto.html"
        },

        {
            name: "Fitness Calculators",
            keywords: "fitness bmi tdee calories macros protein one rep max gym",
            url: "tools/fitness.html"
        }

    ];


    /*
    ---------------------------------------------------------
    RESULTS CONTAINER
    ---------------------------------------------------------
    */

    let resultsContainer =
        document.querySelector(".search-results");


    if (!resultsContainer) {

        resultsContainer =
            document.createElement("div");

        resultsContainer.className =
            "search-results";

        const searchBox =
            searchInput.closest(".hero-search");

        if (searchBox) {
            searchBox.appendChild(resultsContainer);
        }

    }


    /*
    ---------------------------------------------------------
    SEARCH
    ---------------------------------------------------------
    */

    function performSearch() {

        const query =
            searchInput.value
                .trim()
                .toLowerCase();


        resultsContainer.innerHTML = "";


        if (!query) {

            resultsContainer.classList.remove(
                "search-results-visible"
            );

            return;

        }


        const matches =
            tools.filter((tool) => {

                const searchableText =
                    (
                        tool.name +
                        " " +
                        tool.keywords
                    ).toLowerCase();

                return searchableText.includes(query);

            });


        /*
        -----------------------------------------------------
        NO RESULTS
        -----------------------------------------------------
        */

        if (!matches.length) {

            resultsContainer.innerHTML = `
                <div class="search-no-results">
                    No tools found
                </div>
            `;

            resultsContainer.classList.add(
                "search-results-visible"
            );

            return;

        }


        /*
        -----------------------------------------------------
        RESULTS
        -----------------------------------------------------
        */

        matches.forEach((tool) => {

            const result =
                document.createElement("a");

            result.className =
                "search-result";

            result.href =
                tool.url;

            result.innerHTML = `
                <span class="search-result-icon">
                    ↗
                </span>

                <span class="search-result-content">
                    <strong>${tool.name}</strong>
                    <small>Open tool</small>
                </span>
            `;


            resultsContainer.appendChild(result);

        });


        /*
        IMPORTANT:
        Keep results visible.
        */

        resultsContainer.classList.add(
            "search-results-visible"
        );

    }


    /*
    ---------------------------------------------------------
    LIVE SEARCH
    ---------------------------------------------------------
    */

    searchInput.addEventListener(
        "input",
        performSearch
    );


    /*
    ---------------------------------------------------------
    ENTER
    ---------------------------------------------------------
    */

    searchInput.addEventListener(
        "keydown",
        (event) => {

            /*
            DO NOT redirect on Enter.
            Results should remain visible so the user
            can click the desired tool.
            */

            if (event.key === "Enter") {

                event.preventDefault();

                performSearch();

            }


            /*
            ESCAPE
            */

            if (event.key === "Escape") {

                searchInput.value = "";

                resultsContainer.classList.remove(
                    "search-results-visible"
                );

                resultsContainer.innerHTML = "";

                searchInput.blur();

            }

        }
    );


    /*
    ---------------------------------------------------------
    "/" → SEARCH
    ---------------------------------------------------------
    */

    document.addEventListener(
        "keydown",
        (event) => {

            if (
                event.key === "/" &&
                document.activeElement !== searchInput
            ) {

                event.preventDefault();

                searchInput.focus();

            }

        }
    );


    /*
    ---------------------------------------------------------
    NAV SEARCH BUTTON
    ---------------------------------------------------------
    */

    if (searchButton) {

        searchButton.addEventListener(
            "click",
            () => {

                searchInput.focus();

                searchInput.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

            }
        );

    }


    /*
    ---------------------------------------------------------
    CLICK OUTSIDE
    ---------------------------------------------------------
    */

    document.addEventListener(
        "click",
        (event) => {

            if (
                !event.target.closest(".hero-search")
            ) {

                resultsContainer.classList.remove(
                    "search-results-visible"
                );

            }

        }
    );

});