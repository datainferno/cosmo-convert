// =========================================================
// Cosmo//Convert
// Speed Converter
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
    // Every factor represents:
    //
    // 1 unit = X meters per second
    // -----------------------------------------------------

    const units = {


        // -------------------------------------------------
        // METRIC
        // -------------------------------------------------

        ms: {

            name: "Meter per second",

            symbol: "m/s",

            factor: 1

        },


        kmh: {

            name: "Kilometer per hour",

            symbol: "km/h",

            factor: 1000 / 3600

        },


        kmpersec: {

            name: "Kilometer per second",

            symbol: "km/s",

            factor: 1000

        },


        // -------------------------------------------------
        // IMPERIAL
        // -------------------------------------------------

        mph: {

            name: "Mile per hour",

            symbol: "mph",

            factor: 1609.344 / 3600

        },


        fts: {

            name: "Foot per second",

            symbol: "ft/s",

            factor: 0.3048

        },


        milepersec: {

            name: "Mile per second",

            symbol: "mi/s",

            factor: 1609.344

        },


        // -------------------------------------------------
        // NAUTICAL
        // -------------------------------------------------

        knot: {

            name: "Knot",

            symbol: "kn",

            factor: 1852 / 3600

        },


        // -------------------------------------------------
        // ADVANCED
        //
        // Mach 1 is approximately 343 m/s
        // under standard sea-level conditions.
        // -------------------------------------------------

        mach: {

            name: "Mach",

            symbol: "Mach",

            factor: 343

        },


        // -------------------------------------------------
        // SPEED OF LIGHT
        //
        // Exact SI value:
        // 299,792,458 m/s
        // -------------------------------------------------

        c: {

            name: "Speed of light",

            symbol: "c",

            factor: 299792458

        }

    };


    // -----------------------------------------------------
    // STATE
    // -----------------------------------------------------

    let currentFromUnit =
        "kmh";

    let currentToUnit =
        "mph";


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
    // CONVERSION ENGINE
    //
    // input
    //   ↓
    // source → m/s
    //   ↓
    // m/s → target
    //   ↓
    // output
    // -----------------------------------------------------

    function convert() {


        const value =
            parseValue(
                fromInput.value
            );


        if (value === null) {


            if (!fromInput.value.trim()) {

                resultOutput.innerHTML =
                    `<span class="result-placeholder">
                        Result will appear here
                    </span>`;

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
        // SOURCE → METERS PER SECOND
        // -------------------------------------------------

        const metersPerSecond =
            value *
            units[currentFromUnit].factor;



        // -------------------------------------------------
        // METERS PER SECOND → TARGET
        // -------------------------------------------------

        const result =
            metersPerSecond /
            units[currentToUnit].factor;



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



    // -----------------------------------------------------
    // FROM UNIT
    // -----------------------------------------------------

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



    // -----------------------------------------------------
    // TO UNIT
    // -----------------------------------------------------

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



    // -----------------------------------------------------
    // LIVE CONVERSION
    // -----------------------------------------------------

    fromInput.addEventListener(
        "input",
        convert
    );



    // -----------------------------------------------------
    // CLEAR
    // -----------------------------------------------------

    clearButton.addEventListener(
        "click",
        () => {

            fromInput.value = "";

            convert();

            fromInput.focus();

        }
    );



    // -----------------------------------------------------
    // COPY
    // -----------------------------------------------------

    copyButton.addEventListener(
        "click",
        async () => {


            const result =
                resultOutput.textContent.trim();


            if (
                !result ||
                result === "Invalid input" ||
                result === "Result will appear here"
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



    // -----------------------------------------------------
    // SWAP
    // -----------------------------------------------------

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
    // OPEN / CLOSE MORE UNITS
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