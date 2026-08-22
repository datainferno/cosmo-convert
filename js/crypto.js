// =========================================================
// Cosmo//Convert
// Crypto Converter
// Live Market Data
// =========================================================

document.addEventListener("DOMContentLoaded", () => {

    // =====================================================
    // CONFIG
    // =====================================================

    const API_BASE = "https://api.coingecko.com/api/v3";
    const REFRESH_INTERVAL = 60000;


    // =====================================================
    // STATE
    // =====================================================

    let fromAsset = "bitcoin";
    let toAsset = "usd";

    let cryptoAssets = [];
    let priceCache = {};

    let selectedCrypto = null;


    // =====================================================
    // DOM
    // =====================================================

    const fromInput = document.getElementById("fromInput");
    const resultOutput = document.getElementById("resultOutput");

    const fromName = document.getElementById("fromName");
    const toName = document.getElementById("toName");

    const fromUnit = document.getElementById("fromUnit");
    const toUnit = document.getElementById("toUnit");

    const inputStatus = document.getElementById("inputStatus");
    const resultStatus = document.getElementById("resultStatus");

    const clearButton = document.getElementById("clearButton");
    const copyButton = document.getElementById("copyButton");
    const swapButton = document.getElementById("swapButton");

    const fromOptions = document.getElementById("fromOptions");
    const toOptions = document.getElementById("toOptions");

    const moreUnitsToggle =
        document.getElementById("moreUnitsToggle");

    const moreUnitsPanel =
        document.getElementById("moreUnitsPanel");

    const cryptoSearch =
        document.getElementById("cryptoSearch");

    const cryptoList =
        document.getElementById("cryptoList");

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

    const marketPrice =
        document.getElementById("marketPrice");

    const marketChange =
        document.getElementById("marketChange");

    const marketCap =
        document.getElementById("marketCap");


    // =====================================================
    // FIAT CURRENCIES
    // =====================================================

    const fiatAssets = {

        usd: {
            name: "US Dollar",
            symbol: "USD"
        },

        eur: {
            name: "Euro",
            symbol: "EUR"
        },

        gbp: {
            name: "British Pound",
            symbol: "GBP"
        }

    };


    // =====================================================
    // COMMON CRYPTO
    // =====================================================

    const knownAssets = {

        bitcoin: {
            name: "Bitcoin",
            symbol: "BTC"
        },

        ethereum: {
            name: "Ethereum",
            symbol: "ETH"
        },

        solana: {
            name: "Solana",
            symbol: "SOL"
        },

        tether: {
            name: "Tether",
            symbol: "USDT"
        },

        binancecoin: {
            name: "BNB",
            symbol: "BNB"
        },

        "usd-coin": {
            name: "USD Coin",
            symbol: "USDC"
        }

    };


    // =====================================================
    // HELPERS
    // =====================================================

    function isFiat(asset) {
        return Object.prototype.hasOwnProperty.call(
            fiatAssets,
            asset
        );
    }


    function getAssetInfo(asset) {

        if (isFiat(asset)) {
            return fiatAssets[asset];
        }


        if (knownAssets[asset]) {
            return knownAssets[asset];
        }


        const found =
            cryptoAssets.find(
                item => item.id === asset
            );


        if (found) {

            return {
                name: found.name,
                symbol: found.symbol.toUpperCase()
            };

        }


        return {
            name: asset,
            symbol: asset.toUpperCase()
        };

    }


    function formatNumber(value) {

        if (!Number.isFinite(value)) {
            return "—";
        }


        if (value === 0) {
            return "0";
        }


        if (value >= 1000) {

            return value.toLocaleString(
                "en-US",
                {
                    maximumFractionDigits: 2
                }
            );

        }


        if (value >= 1) {

            return value.toLocaleString(
                "en-US",
                {
                    maximumFractionDigits: 6
                }
            );

        }


        return value.toLocaleString(
            "en-US",
            {
                maximumSignificantDigits: 8
            }
        );

    }


    function formatCurrency(value, currency) {

        if (!Number.isFinite(value)) {
            return "—";
        }


        return new Intl.NumberFormat(
            "en-US",
            {
                style: "currency",
                currency: currency.toUpperCase(),
                maximumFractionDigits:
                    value < 1 ? 8 : 2
            }
        ).format(value);

    }


    function formatMarketCap(value) {

        if (!Number.isFinite(value)) {
            return "—";
        }


        if (value >= 1e12) {
            return `$${(value / 1e12).toFixed(2)}T`;
        }


        if (value >= 1e9) {
            return `$${(value / 1e9).toFixed(2)}B`;
        }


        if (value >= 1e6) {
            return `$${(value / 1e6).toFixed(2)}M`;
        }


        return `$${value.toLocaleString("en-US")}`;

    }


    // =====================================================
    // API
    // =====================================================

    async function apiRequest(endpoint) {

        const response =
            await fetch(API_BASE + endpoint);


        if (!response.ok) {

            throw new Error(
                `API error: ${response.status}`
            );

        }


        return response.json();

    }


    // =====================================================
    // GET PRICES
    // =====================================================

    async function getCryptoPrices(ids) {

        if (!ids.length) {
            return {};
        }


        const uniqueIds =
            [...new Set(ids)];


        const endpoint =
            `/simple/price` +
            `?ids=${uniqueIds.join(",")}` +
            `&vs_currencies=usd,eur,gbp` +
            `&include_24hr_change=true` +
            `&include_market_cap=true`;


        const data =
            await apiRequest(endpoint);


        Object.assign(
            priceCache,
            data
        );


        return data;

    }


    // =====================================================
    // GET PRICE OF ONE ASSET
    // Returns value expressed in USD
    // =====================================================

    async function getAssetUSDPrice(asset) {

        if (isFiat(asset)) {

            if (asset === "usd") {
                return 1;
            }


            if (asset === "eur") {

                const data =
                    await getCryptoPrices(["bitcoin"]);

                const btcUSD =
                    data.bitcoin?.usd;

                const btcEUR =
                    data.bitcoin?.eur;

                return btcUSD / btcEUR;

            }


            if (asset === "gbp") {

                const data =
                    await getCryptoPrices(["bitcoin"]);

                const btcUSD =
                    data.bitcoin?.usd;

                const btcGBP =
                    data.bitcoin?.gbp;

                return btcUSD / btcGBP;

            }

        }


        const data =
            await getCryptoPrices([asset]);


        return data[asset]?.usd;

    }


    // =====================================================
    // CONVERT
    // =====================================================

    async function convert() {

        const rawValue =
            fromInput.value.trim();


        if (!rawValue) {

            resultOutput.innerHTML = `
                <span class="result-placeholder">
                    Result will appear here
                </span>
            `;

            inputStatus.textContent =
                "Waiting for input";

            resultStatus.textContent =
                "No result";

            return;

        }


        const amount =
            Number(
                rawValue.replace(",", ".")
            );


        if (
            !Number.isFinite(amount) ||
            amount < 0
        ) {

            resultOutput.innerHTML = `
                <span class="result-placeholder">
                    Enter a valid amount
                </span>
            `;

            inputStatus.textContent =
                "Invalid amount";

            resultStatus.textContent =
                "Conversion failed";

            return;

        }


        inputStatus.textContent =
            "Fetching live price...";

        resultStatus.textContent =
            "Updating...";


        try {

            /*
             * Everything is converted through USD.
             *
             * FROM:
             * amount × FROM_USD_PRICE
             *
             * then:
             *
             * USD_VALUE ÷ TO_USD_PRICE
             */


            const ids = [];


            if (!isFiat(fromAsset)) {
                ids.push(fromAsset);
            }


            if (!isFiat(toAsset)) {
                ids.push(toAsset);
            }


            /*
             * EUR / GBP need BTC as a reference
             * to calculate their USD value.
             */

            if (
                isFiat(fromAsset) &&
                fromAsset !== "usd"
            ) {
                ids.push("bitcoin");
            }


            if (
                isFiat(toAsset) &&
                toAsset !== "usd"
            ) {
                ids.push("bitcoin");
            }


            const prices =
                await getCryptoPrices(ids);


            // =================================================
            // FROM USD VALUE
            // =================================================

            let fromUSDPrice;


            if (fromAsset === "usd") {

                fromUSDPrice = 1;

            } else if (fromAsset === "eur") {

                const btcUSD =
                    prices.bitcoin?.usd;

                const btcEUR =
                    prices.bitcoin?.eur;


                fromUSDPrice =
                    btcUSD / btcEUR;

            } else if (fromAsset === "gbp") {

                const btcUSD =
                    prices.bitcoin?.usd;

                const btcGBP =
                    prices.bitcoin?.gbp;


                fromUSDPrice =
                    btcUSD / btcGBP;

            } else {

                fromUSDPrice =
                    prices[fromAsset]?.usd;

            }


            // =================================================
            // TO USD VALUE
            // =================================================

            let toUSDPrice;


            if (toAsset === "usd") {

                toUSDPrice = 1;

            } else if (toAsset === "eur") {

                const btcUSD =
                    prices.bitcoin?.usd;

                const btcEUR =
                    prices.bitcoin?.eur;


                toUSDPrice =
                    btcUSD / btcEUR;

            } else if (toAsset === "gbp") {

                const btcUSD =
                    prices.bitcoin?.usd;

                const btcGBP =
                    prices.bitcoin?.gbp;


                toUSDPrice =
                    btcUSD / btcGBP;

            } else {

                toUSDPrice =
                    prices[toAsset]?.usd;

            }


            if (
                !Number.isFinite(fromUSDPrice) ||
                !Number.isFinite(toUSDPrice) ||
                fromUSDPrice <= 0 ||
                toUSDPrice <= 0
            ) {

                throw new Error(
                    "Unable to calculate exchange rate."
                );

            }


            // =================================================
            // FINAL CONVERSION
            // =================================================

            const usdValue =
                amount * fromUSDPrice;


            const result =
                usdValue / toUSDPrice;


            // =================================================
            // DISPLAY
            // =================================================

            const fromInfo =
                getAssetInfo(fromAsset);

            const toInfo =
                getAssetInfo(toAsset);


            resultOutput.textContent =
                formatNumber(result);


            inputStatus.textContent =
                `${fromInfo.symbol} live rate`;


            const rate =
                fromUSDPrice / toUSDPrice;


            resultStatus.textContent =
                `1 ${fromInfo.symbol} = ${formatNumber(rate)} ${toInfo.symbol}`;


            updateMarketData();

        } catch (error) {

            console.error(
                "Crypto conversion error:",
                error
            );


            resultOutput.innerHTML = `
                <span class="result-placeholder">
                    Live price unavailable
                </span>
            `;

            inputStatus.textContent =
                "Market data unavailable";

            resultStatus.textContent =
                "Try again shortly";

        }

    }


    // =====================================================
    // HEADER UPDATE
    // =====================================================

    function updateHeaders() {

        const fromInfo =
            getAssetInfo(fromAsset);

        const toInfo =
            getAssetInfo(toAsset);


        fromName.textContent =
            fromInfo.name;

        fromUnit.textContent =
            fromInfo.symbol;


        toName.textContent =
            toInfo.name;

        toUnit.textContent =
            toInfo.symbol;

    }


    // =====================================================
    // ACTIVE BUTTON
    // =====================================================

    function updateActiveButtons() {

        fromOptions
            ?.querySelectorAll(".base-option")
            .forEach(button => {

                button.classList.toggle(
                    "active",
                    button.dataset.unit === fromAsset
                );

            });


        toOptions
            ?.querySelectorAll(".base-option")
            .forEach(button => {

                button.classList.toggle(
                    "active",
                    button.dataset.unit === toAsset
                );

            });

    }


    // =====================================================
    // SELECT FROM
    // =====================================================

    function selectFrom(asset) {

        fromAsset = asset;

        updateHeaders();
        updateActiveButtons();

        convert();

    }


    // =====================================================
    // SELECT TO
    // =====================================================

    function selectTo(asset) {

        toAsset = asset;

        updateHeaders();
        updateActiveButtons();

        convert();

    }


    // =====================================================
    // SETUP QUICK BUTTONS
    // =====================================================

    function setupSelectors() {

        fromOptions
            ?.querySelectorAll(".base-option")
            .forEach(button => {

                button.addEventListener(
                    "click",
                    () => {

                        selectFrom(
                            button.dataset.unit
                        );

                    }
                );

            });


        toOptions
            ?.querySelectorAll(".base-option")
            .forEach(button => {

                button.addEventListener(
                    "click",
                    () => {

                        selectTo(
                            button.dataset.unit
                        );

                    }
                );

            });

    }


    // =====================================================
    // SWAP
    // =====================================================

    function swapAssets() {

        const temporary =
            fromAsset;


        fromAsset =
            toAsset;


        toAsset =
            temporary;


        updateHeaders();
        updateActiveButtons();

        convert();

    }


    swapButton?.addEventListener(
        "click",
        swapAssets
    );


    // =====================================================
    // INPUT
    // =====================================================

    let inputTimer;


    fromInput?.addEventListener(
        "input",
        () => {

            clearTimeout(inputTimer);


            inputTimer =
                setTimeout(
                    convert,
                    300
                );

        }
    );


    // =====================================================
    // CLEAR
    // =====================================================

    clearButton?.addEventListener(
        "click",
        () => {

            fromInput.value = "";


            resultOutput.innerHTML = `
                <span class="result-placeholder">
                    Result will appear here
                </span>
            `;


            inputStatus.textContent =
                "Waiting for input";


            resultStatus.textContent =
                "No result";


            fromInput.focus();

        }
    );


    // =====================================================
    // COPY
    // =====================================================

    copyButton?.addEventListener(
        "click",
        async () => {

            const value =
                resultOutput.textContent.trim();


            if (
                !value ||
                value === "Result will appear here"
            ) {
                return;
            }


            try {

                await navigator.clipboard.writeText(
                    value
                );


                const original =
                    copyButton.textContent;


                copyButton.textContent =
                    "Copied!";


                setTimeout(
                    () => {

                        copyButton.textContent =
                            original;

                    },
                    1200
                );

            } catch (error) {

                console.error(error);

            }

        }
    );


    // =====================================================
    // MORE ASSETS
    // =====================================================

    moreUnitsToggle?.addEventListener(
        "click",
        () => {

            const isOpen =
                moreUnitsToggle.getAttribute(
                    "aria-expanded"
                ) === "true";


            moreUnitsToggle.setAttribute(
                "aria-expanded",
                String(!isOpen)
            );


            moreUnitsPanel.classList.toggle(
                "open",
                !isOpen
            );

        }
    );


    // =====================================================
    // LOAD CRYPTO LIST
    // =====================================================

    async function loadCryptoAssets() {

        try {

            const data =
                await apiRequest(
                    "/coins/markets" +
                    "?vs_currency=usd" +
                    "&order=market_cap_desc" +
                    "&per_page=100" +
                    "&page=1" +
                    "&sparkline=false"
                );


            cryptoAssets =
                data.map(asset => ({

                    id: asset.id,

                    name: asset.name,

                    symbol:
                        asset.symbol.toUpperCase(),

                    image:
                        asset.image,

                    price:
                        asset.current_price

                }));


            renderCryptoList(
                cryptoAssets
            );

        } catch (error) {

            console.error(
                "Crypto list error:",
                error
            );


            cryptoList.innerHTML = `
                <span class="currency-loading">
                    Unable to load assets.
                </span>
            `;

        }

    }


    // =====================================================
    // RENDER CRYPTO LIST
    // =====================================================

    function renderCryptoList(assets) {

        if (!assets.length) {

            cryptoList.innerHTML = `
                <span class="currency-loading">
                    No assets found.
                </span>
            `;

            return;

        }


        cryptoList.innerHTML = "";


        assets.forEach(asset => {

            const button =
                document.createElement("button");


            button.type =
                "button";


            button.className =
                "base-option extended-crypto-option";


            button.dataset.unit =
                asset.id;


            button.innerHTML = `

                <span>
                    ${asset.symbol}
                </span>

                <small>
                    ${asset.name}
                </small>

            `;


            button.addEventListener(
                "click",
                () => {

                    selectedCrypto =
                        asset;


                    selectedUnitName.textContent =
                        `${asset.name} (${asset.symbol})`;


                    unitActionMenu.classList.add(
                        "visible"
                    );

                }
            );


            cryptoList.appendChild(
                button
            );

        });

    }


    // =====================================================
    // CRYPTO SEARCH
    // =====================================================

    cryptoSearch?.addEventListener(
        "input",
        () => {

            const query =
                cryptoSearch.value
                    .trim()
                    .toLowerCase();


            if (!query) {

                renderCryptoList(
                    cryptoAssets
                );

                return;

            }


            const filtered =
                cryptoAssets.filter(
                    asset =>

                        asset.name
                            .toLowerCase()
                            .includes(query)

                        ||

                        asset.symbol
                            .toLowerCase()
                            .includes(query)

                );


            renderCryptoList(
                filtered
            );

        }
    );


    // =====================================================
    // USE SELECTED CRYPTO AS FROM
    // =====================================================

    useAsFrom?.addEventListener(
        "click",
        () => {

            if (!selectedCrypto) {
                return;
            }


            selectFrom(
                selectedCrypto.id
            );


            unitActionMenu.classList.remove(
                "visible"
            );

        }
    );


    // =====================================================
    // USE SELECTED CRYPTO AS TO
    // =====================================================

    useAsTo?.addEventListener(
        "click",
        () => {

            if (!selectedCrypto) {
                return;
            }


            selectTo(
                selectedCrypto.id
            );


            unitActionMenu.classList.remove(
                "visible"
            );

        }
    );


    // =====================================================
    // CLOSE ACTION MENU
    // =====================================================

    unitActionClose?.addEventListener(
        "click",
        () => {

            unitActionMenu.classList.remove(
                "visible"
            );

        }
    );


    // =====================================================
    // MARKET INFORMATION
    // =====================================================

    function updateMarketData() {

        if (
            !marketPrice ||
            !marketChange ||
            !marketCap
        ) {
            return;
        }


        if (isFiat(fromAsset)) {

            marketPrice.textContent =
                "PRICE — —";

            marketChange.textContent =
                "24H — —";

            marketCap.textContent =
                "MARKET CAP — —";

            return;

        }


        const data =
            priceCache[fromAsset];


        if (!data) {
            return;
        }


        const price =
            data.usd;


        const change =
            data.usd_24h_change;


        const cap =
            data.usd_market_cap;


        marketPrice.textContent =
            `PRICE ${formatCurrency(
                price,
                "USD"
            )}`;


        marketChange.textContent =
            `24H ${
                Number.isFinite(change)
                    ? `${change >= 0 ? "+" : ""}${change.toFixed(2)}%`
                    : "—"
            }`;


        marketCap.textContent =
            `MARKET CAP ${formatMarketCap(cap)}`;

    }


    // =====================================================
    // INITIALIZE
    // =====================================================

    setupSelectors();

    updateHeaders();

    updateActiveButtons();

    loadCryptoAssets();

    convert();


    // =====================================================
    // AUTO REFRESH
    // =====================================================

    setInterval(
        () => {

            if (
                fromInput.value.trim()
            ) {

                convert();

            }

        },
        REFRESH_INTERVAL
    );

});