// =========================================================
// Cosmo//Convert
// Numbers Converter
// =========================================================


document.addEventListener("DOMContentLoaded", () => {


    // -----------------------------------------------------
    // ELEMENTS
    // -----------------------------------------------------

    const fromInput = document.getElementById("fromInput");
    const resultOutput = document.getElementById("resultOutput");

    const fromName = document.getElementById("fromName");
    const toName = document.getElementById("toName");

    const fromBase = document.getElementById("fromBase");
    const toBase = document.getElementById("toBase");

    const inputStatus = document.getElementById("inputStatus");
    const resultStatus = document.getElementById("resultStatus");

    const clearButton = document.getElementById("clearButton");
    const copyButton = document.getElementById("copyButton");
    const swapButton = document.getElementById("swapButton");


    // -----------------------------------------------------
    // NUMBER SYSTEM CONFIGURATION
    // -----------------------------------------------------

    const numberSystems = {

        2: {
            name: "Binary",
            short: "BIN",
            prefix: "BASE"
        },

        8: {
            name: "Octal",
            short: "OCT",
            prefix: "BASE"
        },

        10: {
            name: "Decimal",
            short: "DEC",
            prefix: "BASE"
        },

        16: {
            name: "Hexadecimal",
            short: "HEX",
            prefix: "BASE"
        }

    };


    // -----------------------------------------------------
    // STATE
    // -----------------------------------------------------

    let currentFromBase = 2;
    let currentToBase = 10;


    // -----------------------------------------------------
    // UPDATE UI
    // -----------------------------------------------------

    function updateLabels() {

        const fromSystem = numberSystems[currentFromBase];
        const toSystem = numberSystems[currentToBase];


        fromName.textContent = fromSystem.name;
        toName.textContent = toSystem.name;


        fromBase.textContent =
            `${fromSystem.prefix} ${currentFromBase}`;


        toBase.textContent =
            `${toSystem.prefix} ${currentToBase}`;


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
                    Number(button.dataset.base) === currentFromBase
                );

            });


        document
            .querySelectorAll("#toOptions .base-option")
            .forEach((button) => {

                button.classList.toggle(
                    "active",
                    Number(button.dataset.base) === currentToBase
                );

            });

    }


    // -----------------------------------------------------
    // VALIDATION
    // -----------------------------------------------------

    function isValidNumber(value, base) {

        if (!value) {
            return false;
        }


        const patterns = {

            2: /^[01]+$/,

            8: /^[0-7]+$/,

            10: /^[0-9]+$/,

            16: /^[0-9a-fA-F]+$/

        };


        return patterns[base].test(value);

    }


    // -----------------------------------------------------
    // CONVERSION
    // -----------------------------------------------------

    function convert() {

        const rawValue = fromInput.value.trim();


        if (!rawValue) {

            resultOutput.innerHTML =
                `<span class="result-placeholder">
                    Result will appear here
                </span>`;

            inputStatus.textContent =
                "Waiting for input";

            resultStatus.textContent =
                "No result";

            return;

        }


        if (!isValidNumber(rawValue, currentFromBase)) {

            resultOutput.textContent =
                "Invalid input";

            resultOutput.style.color =
                "#77777b";

            inputStatus.textContent =
                "Invalid value";

            resultStatus.textContent =
                "Check the input";

            return;

        }


        const decimalValue =
            parseInt(rawValue, currentFromBase);


        const convertedValue =
            decimalValue.toString(currentToBase).toUpperCase();


        resultOutput.style.color =
            "var(--red-bright)";


        resultOutput.textContent =
            convertedValue;


        resultOutput.classList.remove(
            "result-update"
        );


        void resultOutput.offsetWidth;


        resultOutput.classList.add(
            "result-update"
        );


        inputStatus.textContent =
            `${rawValue.length} character${rawValue.length === 1 ? "" : "s"}`;


        resultStatus.textContent =
            "Converted successfully";

    }


    // -----------------------------------------------------
    // FROM BASE
    // -----------------------------------------------------

    document
        .querySelectorAll("#fromOptions .base-option")
        .forEach((button) => {

            button.addEventListener("click", () => {

                currentFromBase =
                    Number(button.dataset.base);

                updateLabels();

                fromInput.focus();

            });

        });


    // -----------------------------------------------------
    // TO BASE
    // -----------------------------------------------------

    document
        .querySelectorAll("#toOptions .base-option")
        .forEach((button) => {

            button.addEventListener("click", () => {

                currentToBase =
                    Number(button.dataset.base);

                updateLabels();

            });

        });


    // -----------------------------------------------------
    // LIVE INPUT
    // -----------------------------------------------------

    fromInput.addEventListener("input", convert);


    // -----------------------------------------------------
    // CLEAR
    // -----------------------------------------------------

    clearButton.addEventListener("click", () => {

        fromInput.value = "";

        convert();

        fromInput.focus();

    });


    // -----------------------------------------------------
    // COPY
    // -----------------------------------------------------

    copyButton.addEventListener("click", async () => {

        const result = resultOutput.textContent.trim();


        if (
            !result ||
            result === "Invalid input" ||
            result === "Result will appear here"
        ) {
            return;
        }


        try {

            await navigator.clipboard.writeText(result);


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

    });


    // -----------------------------------------------------
    // SWAP
    // -----------------------------------------------------

    swapButton.addEventListener("click", () => {

        const oldFrom = currentFromBase;

        currentFromBase = currentToBase;
        currentToBase = oldFrom;


        swapButton.classList.toggle(
            "swapped"
        );


        updateLabels();


        fromInput.focus();

    });


    // -----------------------------------------------------
    // INITIALIZE
    // -----------------------------------------------------

    updateLabels();

});