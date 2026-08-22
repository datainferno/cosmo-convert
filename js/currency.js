// =========================================================
// Cosmo//Convert
// Live Currency Converter
// =========================================================

document.addEventListener("DOMContentLoaded", () => {

    const API_URL = "https://api.frankfurter.dev/v2";

    let fromCurrency = "EUR";
    let toCurrency = "USD";

    let currencies = {};


    // =====================================================
    // ELEMENTS
    // =====================================================

    const fromInput =
        document.getElementById("fromInput");

    const resultOutput =
        document.getElementById("resultOutput");

    const fromName =
        document.getElementById("fromName");

    const toName =
        document.getElementById("toName");

    const fromUnit =
        document.getElementById("fromUnit");

    const toUnit =
        document.getElementById("toUnit");

    const inputStatus =
        document.getElementById("inputStatus");

    const resultStatus =
        document.getElementById("resultStatus");

    const clearButton =
        document.getElementById("clearButton");

    const copyButton =
        document.getElementById("copyButton");

    const swapButton =
        document.getElementById("swapButton");

    const fromOptions =
        document.getElementById("fromOptions");

    const toOptions =
        document.getElementById("toOptions");

    const currencyList =
        document.getElementById("currencyList");

    const currencySearch =
        document.getElementById("currencySearch");

    const moreUnitsToggle =
        document.getElementById("moreUnitsToggle");

    const moreUnitsPanel =
        document.getElementById("moreUnitsPanel");

    const selectedUnitName =
        document.getElementById("selectedUnitName");

    const unitActionMenu =
        document.getElementById("unitActionMenu");

    const unitActionClose =
        document.getElementById("unitActionClose");

    const useAsFrom =
        document.getElementById("useAsFrom");

    const useAsTo =
        document.getElementById("useAsTo");


    let selectedCurrency = null;


    // =====================================================
    // LOAD CURRENCIES
    // =====================================================

    async function loadCurrencies() {

        try {

            currencyList.innerHTML =
                '<span class="currency-loading">Loading currencies...</span>';


            const response =
                await fetch(
                    `${API_URL}/currencies`
                );


            if (!response.ok) {
                throw new Error(
                    "Failed to load currencies"
                );
            }


            const data =
                await response.json();


            /*
             * Frankfurter returns:
             *
             * {
             *   "USD": "United States Dollar",
             *   "EUR": "Euro",
             *   ...
             * }
             */

            currencies = data;


            renderCurrencyList();

            updateCurrencyNames();

        } catch (error) {

            console.error(
                "Currency loading error:",
                error
            );


            currencyList.innerHTML =
                '<span class="currency-loading">Unable to load currencies.</span>';

        }

    }


    // =====================================================
    // RENDER CURRENCY LIST
    // =====================================================

    function renderCurrencyList(
        searchTerm = ""
    ) {

        currencyList.innerHTML = "";


        const normalizedSearch =
            searchTerm
                .trim()
                .toLowerCase();


        const entries =
            Object.entries(currencies)
                .filter(
                    ([code, name]) => {

                        return (
                            code
                                .toLowerCase()
                                .includes(
                                    normalizedSearch
                                ) ||

                            name
                                .toLowerCase()
                                .includes(
                                    normalizedSearch
                                )
                        );

                    }
                )
                .sort(
                    ([codeA], [codeB]) =>
                        codeA.localeCompare(codeB)
                );


        if (!entries.length) {

            currencyList.innerHTML =
                '<span class="currency-loading">No currencies found.</span>';

            return;

        }


        entries.forEach(
            ([code, name]) => {

                const button =
                    document.createElement(
                        "button"
                    );


                button.type = "button";

                button.className =
                    "extended-unit-option";


                button.dataset.unit =
                    code;


                button.innerHTML = `
                    <span>${code}</span>
                    <small>${name}</small>
                `;


                button.addEventListener(
                    "click",
                    () => {

                        openCurrencyAction(
                            code,
                            name
                        );

                    }
                );


                currencyList.appendChild(
                    button
                );

            }
        );

    }


    // =====================================================
    // UPDATE SELECTED CURRENCY NAMES
    // =====================================================

    function updateCurrencyNames() {

        if (currencies[fromCurrency]) {

            fromName.textContent =
                currencies[fromCurrency];

        }


        if (currencies[toCurrency]) {

            toName.textContent =
                currencies[toCurrency];

        }


        fromUnit.textContent =
            fromCurrency;

        toUnit.textContent =
            toCurrency;

    }


    // =====================================================
    // SET FROM CURRENCY
    // =====================================================

    function setFromCurrency(
        currency
    ) {

        fromCurrency =
            currency;

        updateCurrencyNames();

        updateActiveButtons(
            fromOptions,
            fromCurrency
        );


        if (fromInput.value.trim()) {

            convert();

        }

    }


    // =====================================================
    // SET TO CURRENCY
    // =====================================================

    function setToCurrency(
        currency
    ) {

        toCurrency =
            currency;

        updateCurrencyNames();

        updateActiveButtons(
            toOptions,
            toCurrency
        );


        if (fromInput.value.trim()) {

            convert();

        }

    }


    // =====================================================
    // ACTIVE BUTTONS
    // =====================================================

    function updateActiveButtons(
        container,
        currency
    ) {

        if (!container) {
            return;
        }


        container
            .querySelectorAll(
                ".base-option"
            )
            .forEach(
                button => {

                    button.classList.toggle(
                        "active",
                        button.dataset.unit === currency
                    );

                }
            );

    }


    // =====================================================
    // CONVERT
    // =====================================================

    async function convert() {

        const amount =
            Number(
                fromInput.value
            );


        if (
            !fromInput.value.trim() ||
            !Number.isFinite(amount)
        ) {

            resultOutput.innerHTML =
                '<span class="result-placeholder">Result will appear here</span>';

            inputStatus.textContent =
                "Waiting for input";

            resultStatus.textContent =
                "No result";

            return;

        }


        if (
            fromCurrency ===
            toCurrency
        ) {

            displayResult(
                amount,
                1
            );

            return;

        }


        inputStatus.textContent =
            "Fetching live rate...";

        resultStatus.textContent =
            "Updating...";


        try {

            const response =
                await fetch(
                    `${API_URL}/rate/${fromCurrency}/${toCurrency}`
                );


            if (!response.ok) {

                throw new Error(
                    "Unable to fetch exchange rate"
                );

            }


            const data =
                await response.json();


            const rate =
                Number(data.rate);


            if (!Number.isFinite(rate)) {

                throw new Error(
                    "Invalid exchange rate"
                );

            }


            displayResult(
                amount,
                rate
            );


        } catch (error) {

            console.error(
                "Conversion error:",
                error
            );


            resultOutput.innerHTML =
                '<span class="result-placeholder">Unable to fetch rate</span>';

            inputStatus.textContent =
                "Connection error";

            resultStatus.textContent =
                "No result";

        }

    }


    // =====================================================
    // DISPLAY RESULT
    // =====================================================

    function displayResult(
        amount,
        rate
    ) {

        const converted =
            amount * rate;


        resultOutput.textContent =
            formatNumber(
                converted
            );


        inputStatus.textContent =
            "Live rate loaded";


        resultStatus.textContent =
            `1 ${fromCurrency} = ${formatNumber(rate)} ${toCurrency}`;


        resultOutput.classList.remove(
            "result-update"
        );

        void resultOutput.offsetWidth;

        resultOutput.classList.add(
            "result-update"
        );

    }


    // =====================================================
    // NUMBER FORMAT
    // =====================================================

    function formatNumber(
        value
    ) {

        return new Intl.NumberFormat(
            "en-US",
            {
                maximumFractionDigits: 8
            }
        ).format(value);

    }


    // =====================================================
    // FROM CURRENCY BUTTONS
    // =====================================================

    fromOptions
        .querySelectorAll(
            ".base-option"
        )
        .forEach(
            button => {

                button.addEventListener(
                    "click",
                    () => {

                        setFromCurrency(
                            button.dataset.unit
                        );

                    }
                );

            }
        );


    // =====================================================
    // TO CURRENCY BUTTONS
    // =====================================================

    toOptions
        .querySelectorAll(
            ".base-option"
        )
        .forEach(
            button => {

                button.addEventListener(
                    "click",
                    () => {

                        setToCurrency(
                            button.dataset.unit
                        );

                    }
                );

            }
        );


    // =====================================================
    // LIVE INPUT
    // =====================================================

    let conversionTimeout;


    fromInput.addEventListener(
        "input",
        () => {

            clearTimeout(
                conversionTimeout
            );


            /*
             * Small debounce so we don't
             * hammer the API while typing.
             */

            conversionTimeout =
                setTimeout(
                    convert,
                    350
                );

        }
    );


    // =====================================================
    // ENTER KEY
    // =====================================================

    fromInput.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Enter"
            ) {

                event.preventDefault();

                clearTimeout(
                    conversionTimeout
                );

                convert();

            }

        }
    );


    // =====================================================
    // SWAP
    // =====================================================

    swapButton.addEventListener(
        "click",
        () => {

            const oldFrom =
                fromCurrency;


            fromCurrency =
                toCurrency;


            toCurrency =
                oldFrom;


            updateCurrencyNames();

            updateActiveButtons(
                fromOptions,
                fromCurrency
            );

            updateActiveButtons(
                toOptions,
                toCurrency
            );


            if (
                fromInput.value.trim()
            ) {

                convert();

            }

        }
    );


    // =====================================================
    // CLEAR
    // =====================================================

    clearButton.addEventListener(
        "click",
        () => {

            fromInput.value = "";


            resultOutput.innerHTML =
                '<span class="result-placeholder">Result will appear here</span>';


            inputStatus.textContent =
                "Waiting for input";


            resultStatus.textContent =
                "No result";


            fromInput.focus();

        }
    );


    // =====================================================
    // COPY RESULT
    // =====================================================

    copyButton.addEventListener(
        "click",
        async () => {

            const text =
                resultOutput.textContent.trim();


            if (
                !text ||
                text === "Result will appear here"
            ) {

                return;

            }


            try {

                await navigator.clipboard.writeText(
                    `${text} ${toCurrency}`
                );


                const original =
                    copyButton.textContent;


                copyButton.textContent =
                    "Copied";


                setTimeout(
                    () => {

                        copyButton.textContent =
                            original;

                    },
                    1200
                );


            } catch (error) {

                console.error(
                    "Copy failed:",
                    error
                );

            }

        }
    );


    // =====================================================
    // MORE CURRENCIES TOGGLE
    // =====================================================

    moreUnitsToggle.addEventListener(
        "click",
        () => {

            const expanded =
                moreUnitsToggle.getAttribute(
                    "aria-expanded"
                ) === "true";


            moreUnitsToggle.setAttribute(
                "aria-expanded",
                String(!expanded)
            );


            moreUnitsPanel.classList.toggle(
                "open",
                !expanded
            );

        }
    );


    // =====================================================
    // CURRENCY SEARCH
    // =====================================================

    currencySearch.addEventListener(
        "input",
        () => {

            renderCurrencyList(
                currencySearch.value
            );

        }
    );


    // =====================================================
    // OPEN CURRENCY ACTION
    // =====================================================

    function openCurrencyAction(
        code,
        name
    ) {

        selectedCurrency =
            code;


        selectedUnitName.textContent =
            `${code} — ${name}`;


        unitActionMenu.classList.add(
            "open"
        );

    }


    // =====================================================
    // CLOSE ACTION MENU
    // =====================================================

    unitActionClose.addEventListener(
        "click",
        () => {

            unitActionMenu.classList.remove(
                "open"
            );

            selectedCurrency =
                null;

        }
    );


    // =====================================================
    // USE AS FROM
    // =====================================================

    useAsFrom.addEventListener(
        "click",
        () => {

            if (!selectedCurrency) {
                return;
            }


            setFromCurrency(
                selectedCurrency
            );


            unitActionMenu.classList.remove(
                "open"
            );

        }
    );


    // =====================================================
    // USE AS TO
    // =====================================================

    useAsTo.addEventListener(
        "click",
        () => {

            if (!selectedCurrency) {
                return;
            }


            setToCurrency(
                selectedCurrency
            );


            unitActionMenu.classList.remove(
                "open"
            );

        }
    );


    // =====================================================
    // INITIALIZE
    // =====================================================

    updateActiveButtons(
        fromOptions,
        fromCurrency
    );


    updateActiveButtons(
        toOptions,
        toCurrency
    );


    loadCurrencies();

});