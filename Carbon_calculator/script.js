
console.log("Carbon script loaded");

function calculateTotal() {
    console.log("calculating ...");


    // Add your calculation logic here
    const ELECTRIC_CONVERSION = 0.177;  // UK rate 2025
    const VEHICLE_CONVERSION = 0.168;
    const FLIGHT_CONVERSION = 250;
    const PERSONAL_USE = 500;

    const HOME_DATA = [
        [2500, 3500, 5000],     // Apartment
        [6000, 8500, 11000],    // Small/Medium House
        [10000, 13000, 18000]   // Large House
    ]


    // Get user input values
    let houseSize = parseInt(document.getElementById("houseSize").value);
    console.log(houseSize);   // print out the house size value for debugging

    let residents = parseInt(document.getElementById("residents").value);
    console.log(residents);   // print out the residents value for debugging

    let powerUsage = parseInt(document.getElementById("powerUsage").value);
    console.log(powerUsage);   // print out the power usage value for debugging

    let miles = parseInt(document.getElementById("miles").value);
    console.log(miles);   // print out the miles value for debugging

    let flightHours = parseInt(document.getElementById("flightHours").value);
    console.log(flightHours);   // print out the flight hours value for debugging


    // Calculations
    // Electricity
    let baseKwh = HOME_DATA[houseSize-1][powerUsage - 1];
    let totalKwh = baseKwh + (residents * PERSONAL_USE);
    let elecCo2 = totalKwh * ELECTRIC_CONVERSION;

    // Car and Driving
    let carCo2 = 0;
    const evNote = document.getElementById("ev-note");

    if (powerUsage == 3) {          //  the car miles is on the house bill
        evNote.style.display = 'block';

    } else {
        carCo2 = (miles * 52) * VEHICLE_CONVERSION;  // annual miles
        evNote.style.display = 'none';

    }

    // Flights
    let flightCo2 = flightHours * FLIGHT_CONVERSION;
    
    // Final total
    let finalTotal = Math.round(elecCo2 + carCo2 + flightCo2);

    // Display the result
   const co2Display = document.getElementById("co2-value");
    co2Display.innerHTML = finalTotal.toLocaleString() + "kg";

    console.log("calculation complete");

}