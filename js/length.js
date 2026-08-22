// =========================================================
// Cosmo//Convert
// Length + Area Converter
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
    // HERO ELEMENTS
    // -----------------------------------------------------

    const breadcrumbName =
        document.getElementById("breadcrumbName");

    const converterLabel =
        document.getElementById("converterLabel");

    const converterTitle =
        document.getElementById("converterTitle");

    const converterDescription =
        document.getElementById("converterDescription");

    const infoLabel =
        document.getElementById("infoLabel");

    const infoTitle =
        document.getElementById("infoTitle");

    const infoDescription =
        document.getElementById("infoDescription");

    const supportedBases =
        document.getElementById("supportedBases");


    // -----------------------------------------------------
    // TYPE SWITCHER
    // -----------------------------------------------------

    const typeOptions =
        document.querySelectorAll(".type-option");


    // =====================================================
    // CONVERSION DATABASE
    // =====================================================

    const systems = {


        // =================================================
        // LENGTH
        // =================================================

        length: {

            base: "m",

            units: {

                mm: {
                    name: "Millimeter",
                    symbol: "mm",
                    factor: 0.001
                },

                cm: {
                    name: "Centimeter",
                    symbol: "cm",
                    factor: 0.01
                },

                m: {
                    name: "Meter",
                    symbol: "m",
                    factor: 1
                },

                km: {
                    name: "Kilometer",
                    symbol: "km",
                    factor: 1000
                },

                in: {
                    name: "Inch",
                    symbol: "in",
                    factor: 0.0254
                },

                ft: {
                    name: "Foot",
                    symbol: "ft",
                    factor: 0.3048
                },

                yd: {
                    name: "Yard",
                    symbol: "yd",
                    factor: 0.9144
                },

                mi: {
                    name: "Mile",
                    symbol: "mi",
                    factor: 1609.344
                },

                nmi: {
                    name: "Nautical Mile",
                    symbol: "nmi",
                    factor: 1852
                },

                au: {
                    name: "Astronomical Unit",
                    symbol: "AU",
                    factor: 149597870700
                },

                ly: {
                    name: "Light-year",
                    symbol: "ly",
                    factor: 9460730472580800
                }

            }

        },


        // =================================================
        // AREA
        // =================================================

        area: {

            base: "m2",

            units: {

                mm2: {
                    name: "Square Millimeter",
                    symbol: "mm²",
                    factor: 0.000001
                },

                cm2: {
                    name: "Square Centimeter",
                    symbol: "cm²",
                    factor: 0.0001
                },

                m2: {
                    name: "Square Meter",
                    symbol: "m²",
                    factor: 1
                },

                km2: {
                    name: "Square Kilometer",
                    symbol: "km²",
                    factor: 1000000
                },

                in2: {
                    name: "Square Inch",
                    symbol: "in²",
                    factor: 0.00064516
                },

                ft2: {
                    name: "Square Foot",
                    symbol: "ft²",
                    factor: 0.09290304
                },

                yd2: {
                    name: "Square Yard",
                    symbol: "yd²",
                    factor: 0.83612736
                },

                mi2: {
                    name: "Square Mile",
                    symbol: "mi²",
                    factor: 2589988.110336
                },

                acre: {
                    name: "Acre",
                    symbol: "acre",
                    factor: 4046.8564224
                },

                hectare: {
                    name: "Hectare",
                    symbol: "ha",
                    factor: 10000
                },

                nmi2: {
                    name: "Square Nautical Mile",
                    symbol: "nmi²",
                    factor: 3429904
                }

            }

        }

    };


    // =====================================================
    // STATE
    // =====================================================

    let currentType = "length";

    let currentFromUnit = "m";

    let currentToUnit = "km";

    let selectedExtendedUnit = null;


    // =====================================================
    // GET CURRENT SYSTEM
    // =====================================================

    function getSystem() {

        return systems[currentType];

    }


    // =====================================================
    // UPDATE TYPE UI
    // =====================================================

    function updateTypeUI() {

        const system =
            getSystem();


        typeOptions.forEach((button) => {

            button.classList.toggle(
                "active",
                button.dataset.type === currentType
            );

        });


        if (currentType === "length") {

            breadcrumbName.textContent =
                "Length";

            converterLabel.textContent =
                "LENGTH CONVERTER";

            converterTitle.innerHTML =
                `Length <span>Converter.</span>`;

            converterDescription.textContent =
                "Convert distances and lengths instantly between metric, imperial and astronomical units.";

            infoLabel.textContent =
                "EXTENDED UNITS";

            infoTitle.innerHTML =
                `From millimeters <span>to light-years.</span>`;

            infoDescription.textContent =
                "MASS//TOOLS uses meters as the internal reference unit, allowing every supported length unit to communicate through the same conversion engine.";

        } else {

            breadcrumbName.textContent =
                "Area";

            converterLabel.textContent =
                "AREA CONVERTER";

            converterTitle.innerHTML =
                `Area <span>Converter.</span>`;

            converterDescription.textContent =
                "Convert areas instantly between metric, imperial and land measurement units.";

            infoLabel.textContent =
                "AREA SYSTEM";

            infoTitle.innerHTML =
                `From tiny surfaces <span>to entire regions.</span>`;

            infoDescription.textContent =
                "MASS//TOOLS uses square meters as the internal reference unit, allowing metric, imperial and land-area units to communicate through the same conversion engine.";

        }


        updateSelectors();

        updateMoreUnits();

        updateSupportedUnits();

        updateLabels();

    }


    // =====================================================
    // UPDATE MAIN UNIT SELECTORS
    // =====================================================

    function updateSelectors() {

        const system =
            getSystem();


        const units =
            system.units;


        const fromOptions =
            document.getElementById("fromOptions");

        const toOptions =
            document.getElementById("toOptions");


        fromOptions.innerHTML = "";

        toOptions.innerHTML = "";


        Object.entries(units)
            .forEach(([key, unit]) => {


                /*
                 * Keep astronomical / extended units
                 * inside More Units.
                 */

                const extended =
                    currentType === "length"
                        ? ["nmi", "au", "ly"].includes(key)
                        : ["acre", "hectare", "nmi2"].includes(key);


                if (extended) {
                    return;
                }


                const fromButton =
                    document.createElement("button");


                fromButton.className =
                    "base-option";


                fromButton.dataset.unit =
                    key;


                fromButton.type =
                    "button";


                fromButton.innerHTML =
                    `<span>${unit.symbol}</span>`;


                const toButton =
                    fromButton.cloneNode(true);


                if (key === currentFromUnit) {
                    fromButton.classList.add("active");
                }


                if (key === currentToUnit) {
                    toButton.classList.add("active");
                }


                fromOptions.appendChild(
                    fromButton
                );


                toOptions.appendChild(
                    toButton
                );

            });


        attachBaseOptionEvents();

    }


    // =====================================================
    // BASE OPTION EVENTS
    // =====================================================

    function attachBaseOptionEvents() {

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

    }


    // =====================================================
    // UPDATE LABELS
    // =====================================================

    function updateLabels() {

        const system =
            getSystem();


        const from =
            system.units[currentFromUnit];

        const to =
            system.units[currentToUnit];


        if (!from || !to) {
            return;
        }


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


    // =====================================================
    // ACTIVE BUTTONS
    // =====================================================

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
                moreUnits.classList.toggle("open");


            moreUnitsToggle.setAttribute(
                "aria-expanded",
                isOpen
            );

        }
    );


    // =====================================================
    // UPDATE MORE UNITS
    // =====================================================

    function updateMoreUnits() {

        document
            .querySelectorAll(
                ".extended-unit-group"
            )
            .forEach((group) => {

                group.hidden =
                    group.dataset.category !==
                    currentType;

            });


        unitActionMenu.classList.remove(
            "active"
        );


        selectedExtendedUnit =
            null;

    }


    // =====================================================
    // EXTENDED UNIT CLICK
    // =====================================================

    document
        .querySelectorAll(".extended-unit")
        .forEach((button) => {

            button.addEventListener(
                "click",
                () => {

                    selectedExtendedUnit =
                        button.dataset.unit;


                    selectedUnitName.textContent =
                        getSystem()
                            .units[
                                selectedExtendedUnit
                            ]
                            .name;


                    unitActionMenu.classList.add(
                        "active"
                    );

                }
            );

        });


    // =====================================================
    // CLOSE ACTION MENU
    // =====================================================

    unitActionClose.addEventListener(
        "click",
        () => {

            unitActionMenu.classList.remove(
                "active"
            );

        }
    );


    // =====================================================
    // USE AS FROM
    // =====================================================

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


    // =====================================================
    // USE AS TO
    // =====================================================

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
    // INPUT PARSING
    // =====================================================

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


    // =====================================================
    // RESULT FORMATTING
    // =====================================================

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


    // =====================================================
    // CONVERSION ENGINE
    // =====================================================

    function convert() {

        const value =
            parseValue(fromInput.value);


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


        const system =
            getSystem();


        // Source → base unit

        const baseValue =
            value *
            system.units[currentFromUnit].factor;


        // Base unit → target

        const result =
            baseValue /
            system.units[currentToUnit].factor;


        const formatted =
            formatResult(result);


        resultOutput.style.color =
            "var(--red-bright)";


        resultOutput.textContent =
            formatted;


        // Replay animation

        resultOutput.classList.remove(
            "result-update"
        );


        void resultOutput.offsetWidth;


        resultOutput.classList.add(
            "result-update"
        );


        inputStatus.textContent =
            `${value} ${system.units[currentFromUnit].symbol}`;


        resultStatus.textContent =
            "Converted successfully";

    }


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
                result === "Invalid input"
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
    // SUPPORTED UNITS
    // =====================================================

    function updateSupportedUnits() {

        const system =
            getSystem();


        supportedBases.innerHTML = "";


        Object.values(system.units)
            .forEach((unit) => {

                const span =
                    document.createElement("span");


                span.textContent =
                    unit.symbol;


                supportedBases.appendChild(
                    span
                );

            });

    }


    // =====================================================
    // TYPE SWITCH
    // =====================================================

    typeOptions.forEach((button) => {

        button.addEventListener(
            "click",
            () => {

                const newType =
                    button.dataset.type;


                if (
                    newType === currentType
                ) {
                    return;
                }


                currentType =
                    newType;


                // Default units for each system

                if (currentType === "length") {

                    currentFromUnit =
                        "m";

                    currentToUnit =
                        "km";

                } else {

                    currentFromUnit =
                        "m2";

                    currentToUnit =
                        "ft2";

                }


                fromInput.value = "";


                updateTypeUI();

                fromInput.focus();

            }
        );

    });


    // =====================================================
    // LIVE INPUT
    // =====================================================

    fromInput.addEventListener(
        "input",
        convert
    );


    // =====================================================
    // INITIALIZE
    // =====================================================

    updateTypeUI();

});