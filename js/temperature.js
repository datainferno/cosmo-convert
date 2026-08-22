// =========================================================
// Cosmo//Convert
// Temperature Converter
// =========================================================


document.addEventListener("DOMContentLoaded", () => {


    // -----------------------------------------------------
    // ELEMENTS
    // -----------------------------------------------------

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



    // -----------------------------------------------------
    // UNIT DATABASE
    //
    // Every unit converts:
    //
    // input → Celsius → output
    //
    // This is necessary because temperature scales
    // are not simple proportional conversions.
    // -----------------------------------------------------

    const units = {


        // -------------------------------------------------
        // CELSIUS
        // -------------------------------------------------

        c: {

            name: "Celsius",

            symbol: "°C",

            toCelsius: value =>
                value,

            fromCelsius: value =>
                value

        },


        // -------------------------------------------------
        // FAHRENHEIT
        // -------------------------------------------------

        f: {

            name: "Fahrenheit",

            symbol: "°F",

            toCelsius: value =>
                (value - 32) * 5 / 9,

            fromCelsius: value =>
                value * 9 / 5 + 32

        },


        // -------------------------------------------------
        // KELVIN
        // -------------------------------------------------

        k: {

            name: "Kelvin",

            symbol: "K",

            toCelsius: value =>
                value - 273.15,

            fromCelsius: value =>
                value + 273.15

        },


        // -------------------------------------------------
        // RANKINE
        // -------------------------------------------------

        rankine: {

            name: "Rankine",

            symbol: "°R",

            toCelsius: value =>
                (value - 491.67) * 5 / 9,

            fromCelsius: value =>
                (value + 273.15) * 9 / 5

        },


        // -------------------------------------------------
        // RÉAUMUR
        // -------------------------------------------------

        reaumur: {

            name: "Réaumur",

            symbol: "°Ré",

            toCelsius: value =>
                value * 1.25,

            fromCelsius: value =>
                value * 0.8

        },


        // -------------------------------------------------
        // DELISLE
        // -------------------------------------------------

        delisle: {

            name: "Delisle",

            symbol: "°De",

            toCelsius: value =>
                100 - value * 2 / 3,

            fromCelsius: value =>
                (100 - value) * 3 / 2

        },


        // -------------------------------------------------
        // NEWTON
        // -------------------------------------------------

        newton: {

            name: "Newton",

            symbol: "°N",

            toCelsius: value =>
                value * 100 / 11,

            fromCelsius: value =>
                value * 11 / 100

        },


        // -------------------------------------------------
        // RØMER
        // -------------------------------------------------

        romer: {

            name: "Rømer",

            symbol: "°Rø",

            toCelsius: value =>
                (value - 7.5) * 40 / 21,

            fromCelsius: value =>
                value * 21 / 40 + 7.5

        }

    };



    // -----------------------------------------------------
    // STATE
    // -----------------------------------------------------

    let currentFromUnit =
        "c";

    let currentToUnit =
        "f";


    let selectedExtendedUnit =
        null;



    // -----------------------------------------------------
    // UPDATE LABELS
    // -----------------------------------------------------

    function updateLabels() {

        const from =
            units[currentFromUnit];

        const to =
            units[currentToUnit];


        fromName.textContent =
            from.name;


        toName.textContent =
            to.name;


        fromUnit.textContent =
            from.symbol;


        toUnit.textContent =
            to.symbol;


        updateActiveButtons();

        convert();

    }



    // -----------------------------------------------------
    // ACTIVE BUTTONS
    // -----------------------------------------------------

    function updateActiveButtons() {


        document
            .querySelectorAll("#fromOptions .base-option")
            .forEach((button) => {

                button.classList.toggle(
                    "active",
                    button.dataset.unit === currentFromUnit
                );

            });


        document
            .querySelectorAll("#toOptions .base-option")
            .forEach((button) => {

                button.classList.toggle(
                    "active",
                    button.dataset.unit === currentToUnit
                );

            });

    }



    // -----------------------------------------------------
    // INPUT PARSER
    // -----------------------------------------------------

    function parseValue(value) {

        const normalized =
            value
                .trim()
                .replace(",", ".");


        if (!normalized) {
            return null;
        }


        const number =
            Number(normalized);


        return Number.isFinite(number)
            ? number
            : null;

    }



    // -----------------------------------------------------
    // FORMAT RESULT
    // -----------------------------------------------------

    function formatResult(value) {


        if (Object.is(value, -0)) {
            return "0";
        }


        if (value === 0) {
            return "0";
        }


        if (
            Math.abs(value) >= 1e-10 &&
            Math.abs(value) < 1e21
        ) {

            return Number(
                value.toPrecision(12)
            ).toString();

        }


        return value.toExponential(10);

    }



    // -----------------------------------------------------
    // VALID TEMPERATURE RANGE
    //
    // Celsius is allowed to go down to absolute zero.
    //
    // Absolute zero:
    //
    // -273.15 °C
    //
    // We validate after converting the input to Celsius.
    // -----------------------------------------------------

    function isBelowAbsoluteZero(celsius) {

        return celsius < -273.15;

    }



    // -----------------------------------------------------
    // CONVERSION ENGINE
    //
    // INPUT
    //   ↓
    // source → Celsius
    //   ↓
    // Celsius → target
    //   ↓
    // OUTPUT
    // -----------------------------------------------------

    function convert() {


        const value =
            parseValue(
                fromInput.value
            );


        // -------------------------------------------------
        // EMPTY / INVALID
        // -------------------------------------------------

        if (value === null) {


            if (!fromInput.value.trim()) {

                resultOutput.innerHTML =
                    `<span class="result-placeholder">
                        Result will appear here
                    </span>`;

                resultOutput.style.color =
                    "var(--red-bright)";

                inputStatus.textContent =
                    "Waiting for input";

                resultStatus.textContent =
                    "No result";

            } else {

                resultOutput.textContent =
                    "Invalid input";

                resultOutput.style.color =
                    "#77777b";

                inputStatus.textContent =
                    "Invalid value";

                resultStatus.textContent =
                    "Check the input";

            }


            return;

        }



        // -------------------------------------------------
        // SOURCE → CELSIUS
        // -------------------------------------------------

        const celsius =
            units[currentFromUnit]
                .toCelsius(value);



        // -------------------------------------------------
        // ABSOLUTE ZERO CHECK
        // -------------------------------------------------

        if (isBelowAbsoluteZero(celsius)) {

            resultOutput.textContent =
                "Below absolute zero";

            resultOutput.style.color =
                "#77777b";

            inputStatus.textContent =
                "Invalid temperature";

            resultStatus.textContent =
                "Below absolute zero";

            return;

        }



        // -------------------------------------------------
        // CELSIUS → TARGET
        // -------------------------------------------------

        const result =
            units[currentToUnit]
                .fromCelsius(celsius);



        // -------------------------------------------------
        // FORMAT
        // -------------------------------------------------

        const formatted =
            formatResult(result);


        resultOutput.style.color =
            "var(--red-bright)";


        resultOutput.textContent =
            formatted;



        // -------------------------------------------------
        // RESULT ANIMATION
        // -------------------------------------------------

        resultOutput.classList.remove(
            "result-update"
        );


        void resultOutput.offsetWidth;


        resultOutput.classList.add(
            "result-update"
        );



        // -------------------------------------------------
        // STATUS
        // -------------------------------------------------

        inputStatus.textContent =
            `${value} ${units[currentFromUnit].symbol}`;


        resultStatus.textContent =
            "Converted successfully";

    }



    // =====================================================
    // FROM UNIT
    // =====================================================

    document
        .querySelectorAll("#fromOptions .base-option")
        .forEach((button) => {

            button.addEventListener(
                "click",
                () => {

                    currentFromUnit =
                        button.dataset.unit;


                    updateLabels();

                    fromInput.focus();

                }
            );

        });



    // =====================================================
    // TO UNIT
    // =====================================================

    document
        .querySelectorAll("#toOptions .base-option")
        .forEach((button) => {

            button.addEventListener(
                "click",
                () => {

                    currentToUnit =
                        button.dataset.unit;


                    updateLabels();

                }
            );

        });



    // =====================================================
    // LIVE CONVERSION
    // =====================================================

    fromInput.addEventListener(
        "input",
        convert
    );



    // =====================================================
    // CLEAR
    // =====================================================

    clearButton.addEventListener(
        "click",
        () => {

            fromInput.value = "";

            convert();

            fromInput.focus();

        }
    );



    // =====================================================
    // COPY
    // =====================================================

    copyButton.addEventListener(
        "click",
        async () => {


            const result =
                resultOutput.textContent.trim();


            if (
                !result ||
                result === "Invalid input" ||
                result === "Result will appear here" ||
                result === "Below absolute zero"
            ) {

                return;

            }


            try {

                await navigator.clipboard.writeText(
                    result
                );


                copyButton.textContent =
                    "Copied ✓";


                copyButton.classList.add(
                    "copied"
                );


                setTimeout(() => {

                    copyButton.textContent =
                        "Copy";


                    copyButton.classList.remove(
                        "copied"
                    );

                }, 1400);


            } catch (error) {

                console.error(
                    "Could not copy result:",
                    error
                );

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
                currentFromUnit;


            currentFromUnit =
                currentToUnit;


            currentToUnit =
                oldFrom;


            swapButton.classList.toggle(
                "swapped"
            );


            updateLabels();

            fromInput.focus();

        }
    );



    // =====================================================
    // MORE UNITS
    // =====================================================

    const moreUnits =
        document.querySelector(".more-units");


    const moreUnitsToggle =
        document.getElementById("moreUnitsToggle");


    const unitActionMenu =
        document.getElementById("unitActionMenu");


    const selectedUnitName =
        document.getElementById("selectedUnitName");


    const unitActionClose =
        document.getElementById("unitActionClose");


    const useAsFrom =
        document.getElementById("useAsFrom");


    const useAsTo =
        document.getElementById("useAsTo");



    // -----------------------------------------------------
    // OPEN / CLOSE
    // -----------------------------------------------------

    moreUnitsToggle.addEventListener(
        "click",
        () => {


            const isOpen =
                moreUnits.classList.toggle(
                    "open"
                );


            moreUnitsToggle.setAttribute(
                "aria-expanded",
                isOpen
            );

        }
    );



    // -----------------------------------------------------
    // SELECT EXTENDED UNIT
    // -----------------------------------------------------

    document
        .querySelectorAll(".extended-unit")
        .forEach((button) => {


            button.addEventListener(
                "click",
                () => {


                    selectedExtendedUnit =
                        button.dataset.unit;


                    selectedUnitName.textContent =
                        units[
                            selectedExtendedUnit
                        ].name;


                    unitActionMenu.classList.add(
                        "active"
                    );

                }
            );

        });



    // -----------------------------------------------------
    // CLOSE ACTION MENU
    // -----------------------------------------------------

    unitActionClose.addEventListener(
        "click",
        () => {

            unitActionMenu.classList.remove(
                "active"
            );

        }
    );



    // -----------------------------------------------------
    // USE AS FROM
    // -----------------------------------------------------

    useAsFrom.addEventListener(
        "click",
        () => {


            if (!selectedExtendedUnit) {
                return;
            }


            currentFromUnit =
                selectedExtendedUnit;


            updateLabels();


            unitActionMenu.classList.remove(
                "active"
            );


            fromInput.focus();

        }
    );



    // -----------------------------------------------------
    // USE AS TO
    // -----------------------------------------------------

    useAsTo.addEventListener(
        "click",
        () => {


            if (!selectedExtendedUnit) {
                return;
            }


            currentToUnit =
                selectedExtendedUnit;


            updateLabels();


            unitActionMenu.classList.remove(
                "active"
            );

        }
    );



    // =====================================================
    // INITIALIZE
    // =====================================================

    updateLabels();

});