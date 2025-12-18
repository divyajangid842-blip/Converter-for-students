const div = document.getElementById("cta");
const convertBtn = document.getElementById("btn");
const userInput = document.getElementById("userValue");

convertBtn.addEventListener("click", () => {
    div.innerHTML = `
        <button id="lengthBtn">Length (Meter/Feet)</button>
        <button id="volumeBtn">Volume (Liters/Gallons)</button>
        <button id="massBtn">Mass (Kilograms/Pounds)</button>
    `;

    // Length conversion
    document.getElementById("lengthBtn").addEventListener("click", () => {
        const value = parseFloat(userInput.value) || 0;
        const metersToFeet = value * 3.28084;
        const feetToMeters = value * 0.3048;

        div.innerHTML = `
            <p>${value} meters = ${metersToFeet.toFixed(2)} feet</p>
            <p>${value} feet = ${feetToMeters.toFixed(2)} meters</p>
            <button id="backBtn">Back</button>
        `;
        document.getElementById("backBtn").addEventListener("click", () => convertBtn.click());
    });

    // Volume conversion
    document.getElementById("volumeBtn").addEventListener("click", () => {
        const value = parseFloat(userInput.value) || 0;
        const litersToGallons = value * 0.264172;
        const gallonsToLiters = value * 3.78541;

        div.innerHTML = `
            <p>${value} liters = ${litersToGallons.toFixed(3)} gallons</p>
            <p>${value} gallons = ${gallonsToLiters.toFixed(3)} liters</p>
            <button id="backBtn">Back</button>
        `;
        document.getElementById("backBtn").addEventListener("click", () => convertBtn.click());
    });

    // Mass conversion
    document.getElementById("massBtn").addEventListener("click", () => {
        const value = parseFloat(userInput.value) || 0;
        const kilosToPounds = value * 2.20462;
        const poundsToKilos = value * 0.453592;

        div.innerHTML = `
            <p>${value} kilos = ${kilosToPounds.toFixed(3)} pounds</p>
            <p>${value} pounds = ${poundsToKilos.toFixed(3)} kilos</p>
            <button id="backBtn">Back</button>
        `;
        document.getElementById("backBtn").addEventListener("click", () => convertBtn.click());
    });
});