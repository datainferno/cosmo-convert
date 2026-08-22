// =========================================================
// Cosmo//Convert
// Data Converter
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
    // Every value represents:
    //
    // 1 unit = X BYTES
    //
    // SI:
    // 1 KB = 1000 bytes
    //
    // IEC:
    // 1 KiB = 1024 bytes
    //
    // Bit:
    // 1 byte = 8 bits
    // -----------------------------------------------------

    const units = {


        // =================================================
        // BASIC
        // =================================================

        bit: {

            name: "Bit",

            symbol: "bit",

            factor: 1 / 8

        },


        byte: {

            name: "Byte",

            symbol: "B",

            factor: 1

        },


        // =================================================
        // DECIMAL / SI
        // =================================================

        kb: {

            name: "Kilobyte",

            symbol: "KB",

            factor: 1e3

        },


        mb: {

            name: "Megabyte",

            symbol: "MB",

            factor: 1e6

        },


        gb: {

            name: "Gigabyte",

            symbol: "GB",

            factor: 1e9

        },


        tb: {

            name: "Terabyte",

            symbol: "TB",

            factor: 1e12

        },


        pb: {

            name: "Petabyte",

            symbol: "PB",

            factor: 1e15

        },


        eb: {

            name: "Exabyte",

            symbol: "EB",

            factor: 1e18

        },


        zb: {

            name: "Zettabyte",

            symbol: "ZB",

            factor: 1e21

        },


        yb: {

            name: "Yottabyte",

            symbol: "YB",

            factor: 1e24

        },


        // =================================================
        // BINARY / IEC
        // =================================================

        kib: {

            name: "Kibibyte",

            symbol: "KiB",

            factor: 1024

        },


        mib: {

            name: "Mebibyte",

            symbol: "MiB",

            factor: 1024 ** 2

        },


        gib: {

            name: "Gibibyte",

            symbol: "GiB",

            factor: 1024 ** 3

        },


        tib: {

            name: "Tebibyte",

            symbol: "TiB",

            factor: 1024 ** 4

        },


        pib: {

            name: "Pebibyte",

            symbol: "PiB",

            factor: 1024 ** 5

        },


        eib: {

            name: "Exbibyte",

            symbol: "EiB",

            factor: 1024 ** 6

        },


        zib: {

            name: "Zebibyte",

            symbol: "ZiB",

            factor: 1024 ** 7

        },


        yib: {

            name: "Yobibyte",

            symbol: "YiB",

            factor: 1024 ** 8

        }

    };


    // -----------------------------------------------------
    // STATE
    // -----------------------------------------------------

    let currentFromUnit = "mb";

    let currentToUnit = "gb";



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
    // INPUT
    //   ↓
    // source unit → bytes
    //   ↓
    // bytes → target unit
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
        // SOURCE → BYTES
        // -------------------------------------------------

        const bytes =
            value *
            units[currentFromUnit].factor;



        // -------------------------------------------------
        // BYTES → TARGET
        // -------------------------------------------------

        const result =
            bytes /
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


    let selectedExtendedUnit =
        null;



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