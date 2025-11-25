/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

const convertBtn = document.getElementById("convert-btn")



convertBtn.addEventListener("click", function(){
    console.log("Button Clicked!")
    
    const mainNum = document.getElementById("main-num").value
    const number = parseFloat(mainNum);

    if (isNaN(number)) {
        alert("Please enter a valid number")
        return
    }

    // length conversions
    const metersToFeet = (number * 3.281).toFixed(3);
    const feetToMeters = (number / 3.281).toFixed(3);
    
    // volume conversions
    const litersToGallons = (number * 0.264).toFixed(3);
    const gallonsToLiters = (number / 0.264).toFixed(3);

    //mass conversions
    const kilogramsToPounds = (number * 2.204).toFixed(3);
    const poundsToKilograms = (number / 2.204).toFixed(3);

    //display conversion results in HTML

    document.getElementById("length-el").textContent = 
        `${number} meters = ${metersToFeet} feet | ${number} feet = ${feetToMeters} meters`
    
    document.getElementById("volume-el").textContent =
        `${number} liters = ${litersToGallons} gallons | ${number} gallons = ${gallonsToLiters} liters`

    document.getElementById("mass-el").textContent =
        `${number} kilograms = ${kilogramsToPounds} pounds | ${number} liters = ${poundsToKilograms} kilograms`

})
