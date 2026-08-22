// =========================================================
// Cosmo//Convert
// FITNESS TOOLS
//
// BMI
// TDEE
// MACROS
// PROTEIN
// ACTIVITY CALORIES
// ONE REP MAX
// =========================================================


document.addEventListener("DOMContentLoaded", () => {


    // =====================================================
    // HELPERS
    // =====================================================

    function animateResult(element) {

        element.classList.remove(
            "result-update"
        );

        void element.offsetWidth;

        element.classList.add(
            "result-update"
        );

    }


    function roundHalf(value) {

        return Math.round(value * 2) / 2;

    }



    // =====================================================
    // BMI CALCULATOR
    // =====================================================

    const bmiHeight =
        document.getElementById("bmiHeightInput");

    const bmiWeight =
        document.getElementById("bmiWeightInput");

    const bmiCalculate =
        document.getElementById("bmiCalculate");

    const bmiClear =
        document.getElementById("bmiClear");

    const bmiResult =
        document.getElementById("bmiResult");

    const bmiCategory =
        document.getElementById("bmiCategory");

    const bmiMessage =
        document.getElementById("bmiMessage");


    function calculateBMI() {

        const height =
            Number(bmiHeight.value);

        const weight =
            Number(bmiWeight.value);


        if (
            !height ||
            !weight ||
            height <= 0 ||
            weight <= 0
        ) {

            bmiResult.textContent = "—";

            bmiCategory.textContent =
                "Enter valid details";

            bmiMessage.textContent =
                "Please enter your height and weight.";

            return;

        }


        const heightMeters =
            height / 100;


        const bmi =
            weight /
            (
                heightMeters *
                heightMeters
            );


        bmiResult.textContent =
            bmi.toFixed(1);


        if (bmi < 18.5) {

            bmiCategory.textContent =
                "Underweight";

            bmiMessage.textContent =
                "Your BMI falls below the standard healthy range.";

        } else if (bmi < 25) {

            bmiCategory.textContent =
                "Normal range";

            bmiMessage.textContent =
                "Your BMI falls within the standard healthy range.";

        } else if (bmi < 30) {

            bmiCategory.textContent =
                "Overweight";

            bmiMessage.textContent =
                "Your BMI falls above the standard healthy range.";

        } else {

            bmiCategory.textContent =
                "Obesity range";

            bmiMessage.textContent =
                "Your BMI is above the standard healthy range.";

        }


        animateResult(bmiResult);

    }


    bmiCalculate.addEventListener(
        "click",
        calculateBMI
    );


    bmiClear.addEventListener(
        "click",
        () => {

            bmiHeight.value = "";
            bmiWeight.value = "";

            bmiResult.textContent = "—";

            bmiCategory.textContent =
                "Enter your details";

            bmiMessage.textContent =
                "Your BMI result will appear here.";

            bmiHeight.focus();

        }
    );



    // =====================================================
    // TDEE CALCULATOR
    // =====================================================

    const tdeeAge =
        document.getElementById("tdeeAge");

    const tdeeHeight =
        document.getElementById("tdeeHeight");

    const tdeeWeight =
        document.getElementById("tdeeWeight");

    const tdeeCalculate =
        document.getElementById("tdeeCalculate");

    const tdeeClear =
        document.getElementById("tdeeClear");

    const tdeeResult =
        document.getElementById("tdeeResult");

    const tdeeMessage =
        document.getElementById("tdeeMessage");


    function calculateTDEE() {

        const age =
            Number(tdeeAge.value);

        const height =
            Number(tdeeHeight.value);

        const weight =
            Number(tdeeWeight.value);


        const sex =
            document.querySelector(
                'input[name="tdeeSex"]:checked'
            )?.value;


        const activity =
            Number(
                document.querySelector(
                    'input[name="tdeeActivity"]:checked'
                )?.value
            );


        if (
            !age ||
            !height ||
            !weight
        ) {

            tdeeResult.textContent = "—";

            tdeeMessage.textContent =
                "Please enter valid age, height and weight.";

            return;

        }


        let bmr;


        if (sex === "male") {

            bmr =
                (
                    10 * weight
                ) +
                (
                    6.25 * height
                ) -
                (
                    5 * age
                ) +
                5;

        } else {

            bmr =
                (
                    10 * weight
                ) +
                (
                    6.25 * height
                ) -
                (
                    5 * age
                ) -
                161;

        }


        const tdee =
            bmr * activity;


        tdeeResult.textContent =
            Math.round(tdee).toLocaleString();


        tdeeMessage.textContent =
            `Estimated BMR: ${Math.round(bmr).toLocaleString()} calories/day.`;


        animateResult(tdeeResult);

    }


    tdeeCalculate.addEventListener(
        "click",
        calculateTDEE
    );


    tdeeClear.addEventListener(
        "click",
        () => {

            tdeeAge.value = "";
            tdeeHeight.value = "";
            tdeeWeight.value = "";

            tdeeResult.textContent = "—";

            tdeeMessage.textContent =
                "Enter your details to calculate your TDEE.";

            tdeeAge.focus();

        }
    );



    // =====================================================
    // MACRO CALCULATOR
    // =====================================================

    const macroTdee =
        document.getElementById("macroTdee");

    const macroWeight =
        document.getElementById("macroWeight");

    const macroCalculate =
        document.getElementById("macroCalculate");

    const macroClear =
        document.getElementById("macroClear");

    const macroCalories =
        document.getElementById("macroCalories");

    const macroProteinResult =
        document.getElementById("macroProteinResult");

    const macroCarbs =
        document.getElementById("macroCarbs");

    const macroFats =
        document.getElementById("macroFats");


    function calculateMacros() {

        const tdee =
            Number(macroTdee.value);

        const weight =
            Number(macroWeight.value);


        const goal =
            document.querySelector(
                'input[name="macroGoal"]:checked'
            )?.value;


        const proteinPerKg =
            Number(
                document.querySelector(
                    'input[name="macroProtein"]:checked'
                )?.value
            );


        if (
            !tdee ||
            !weight
        ) {

            macroCalories.textContent = "—";
            macroProteinResult.textContent = "—";
            macroCarbs.textContent = "—";
            macroFats.textContent = "—";

            return;

        }


        let calories =
            tdee;


        if (goal === "cut") {

            calories *= 0.8;

        } else if (goal === "bulk") {

            calories *= 1.1;

        }


        calories =
            Math.round(calories);


        const protein =
            Math.round(
                weight *
                proteinPerKg
            );


        const proteinCalories =
            protein * 4;


        const fatCalories =
            calories * 0.25;


        const fat =
            Math.round(
                fatCalories / 9
            );


        const remainingCalories =
            Math.max(
                calories -
                proteinCalories -
                (fat * 9),
                0
            );


        const carbs =
            Math.round(
                remainingCalories / 4
            );


        macroCalories.textContent =
            calories.toLocaleString();

        macroProteinResult.textContent =
            protein;

        macroCarbs.textContent =
            carbs;

        macroFats.textContent =
            fat;


        [
            macroCalories,
            macroProteinResult,
            macroCarbs,
            macroFats
        ].forEach(animateResult);

    }


    macroCalculate.addEventListener(
        "click",
        calculateMacros
    );


    macroClear.addEventListener(
        "click",
        () => {

            macroTdee.value = "";
            macroWeight.value = "";

            macroCalories.textContent = "—";
            macroProteinResult.textContent = "—";
            macroCarbs.textContent = "—";
            macroFats.textContent = "—";

            macroTdee.focus();

        }
    );



    // =====================================================
    // PROTEIN CALCULATOR
    // =====================================================

    const proteinWeight =
        document.getElementById("proteinWeight");

    const proteinCalculate =
        document.getElementById("proteinCalculate");

    const proteinClear =
        document.getElementById("proteinClear");

    const proteinResult =
        document.getElementById("proteinResult");

    const proteinMessage =
        document.getElementById("proteinMessage");


    function calculateProtein() {

        const weight =
            Number(proteinWeight.value);


        const target =
            Number(
                document.querySelector(
                    'input[name="proteinTarget"]:checked'
                )?.value
            );


        if (
            !weight ||
            weight <= 0
        ) {

            proteinResult.textContent = "—";

            proteinMessage.textContent =
                "Please enter a valid body weight.";

            return;

        }


        const protein =
            Math.round(
                weight *
                target
            );


        proteinResult.textContent =
            protein;


        proteinMessage.textContent =
            `Based on a target of ${target} g/kg body weight.`;


        animateResult(proteinResult);

    }


    proteinCalculate.addEventListener(
        "click",
        calculateProtein
    );


    proteinClear.addEventListener(
        "click",
        () => {

            proteinWeight.value = "";

            proteinResult.textContent = "—";

            proteinMessage.textContent =
                "Enter your weight to calculate your target.";

            proteinWeight.focus();

        }
    );



    // =====================================================
    // ACTIVITY CALORIES
    // =====================================================

    const calorieWeight =
        document.getElementById("calorieWeight");

    const calorieDuration =
        document.getElementById("calorieDuration");

    const calorieCalculate =
        document.getElementById("calorieCalculate");

    const calorieClear =
        document.getElementById("calorieClear");

    const calorieResult =
        document.getElementById("calorieResult");

    const calorieMessage =
        document.getElementById("calorieMessage");


    function calculateCalories() {

        const weight =
            Number(calorieWeight.value);

        const duration =
            Number(calorieDuration.value);


        const met =
            Number(
                document.querySelector(
                    'input[name="calorieActivity"]:checked'
                )?.value
            );


        if (
            !weight ||
            !duration
        ) {

            calorieResult.textContent = "—";

            calorieMessage.textContent =
                "Please enter a valid weight and duration.";

            return;

        }


        /*
         * MET formula
         *
         * kcal/min =
         * MET × 3.5 × bodyweight / 200
         */

        const calories =
            (
                met *
                3.5 *
                weight /
                200
            ) *
            duration;


        calorieResult.textContent =
            Math.round(
                calories
            ).toLocaleString();


        calorieMessage.textContent =
            `Estimated expenditure for ${duration} minutes of activity.`;


        animateResult(calorieResult);

    }


    calorieCalculate.addEventListener(
        "click",
        calculateCalories
    );


    calorieClear.addEventListener(
        "click",
        () => {

            calorieWeight.value = "";
            calorieDuration.value = "";

            calorieResult.textContent = "—";

            calorieMessage.textContent =
                "Enter your activity details.";

            calorieWeight.focus();

        }
    );



    // =====================================================
    // ONE REP MAX
    // =====================================================

    const oneRepWeight =
        document.getElementById("oneRepWeight");

    const oneRepReps =
        document.getElementById("oneRepReps");

    const oneRepCalculate =
        document.getElementById("oneRepCalculate");

    const oneRepClear =
        document.getElementById("oneRepClear");

    const oneRepResult =
        document.getElementById("oneRepResult");

    const oneRepMessage =
        document.getElementById("oneRepMessage");

    const percent90 =
        document.getElementById("percent90");

    const percent80 =
        document.getElementById("percent80");

    const percent70 =
        document.getElementById("percent70");

    const percent60 =
        document.getElementById("percent60");


    function calculateOneRepMax() {

        const weight =
            Number(oneRepWeight.value);

        const reps =
            Number(oneRepReps.value);


        const formula =
            document.querySelector(
                'input[name="oneRepFormula"]:checked'
            )?.value;


        if (
            !weight ||
            !reps ||
            reps < 1
        ) {

            oneRepResult.textContent = "—";

            oneRepMessage.textContent =
                "Please enter a valid weight and repetition count.";

            return;

        }


        let oneRepMax;


        if (formula === "epley") {

            oneRepMax =
                weight *
                (
                    1 +
                    reps / 30
                );

        }


        if (formula === "brzycki") {

            if (reps >= 37) {

                oneRepResult.textContent = "—";

                oneRepMessage.textContent =
                    "Brzycki estimation requires fewer than 37 repetitions.";

                return;

            }


            oneRepMax =
                weight *
                36 /
                (
                    37 - reps
                );

        }


        oneRepMax =
            roundHalf(oneRepMax);


        oneRepResult.textContent =
            oneRepMax.toLocaleString(
                "en-US",
                {
                    maximumFractionDigits: 1
                }
            );


        oneRepMessage.textContent =
            `Estimated using the ${
                formula === "epley"
                    ? "Epley"
                    : "Brzycki"
            } formula.`;


        percent90.textContent =
            `90% — ${roundHalf(oneRepMax * 0.90)} kg`;

        percent80.textContent =
            `80% — ${roundHalf(oneRepMax * 0.80)} kg`;

        percent70.textContent =
            `70% — ${roundHalf(oneRepMax * 0.70)} kg`;

        percent60.textContent =
            `60% — ${roundHalf(oneRepMax * 0.60)} kg`;


        animateResult(oneRepResult);

    }


    oneRepCalculate.addEventListener(
        "click",
        calculateOneRepMax
    );


    oneRepClear.addEventListener(
        "click",
        () => {

            oneRepWeight.value = "";
            oneRepReps.value = "";

            oneRepResult.textContent = "—";

            oneRepMessage.textContent =
                "Enter your weight and repetitions.";

            percent90.textContent =
                "90% — —";

            percent80.textContent =
                "80% — —";

            percent70.textContent =
                "70% — —";

            percent60.textContent =
                "60% — —";

            oneRepWeight.focus();

        }
    );

});