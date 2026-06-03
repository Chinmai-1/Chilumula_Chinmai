// Task 2

const eventName = "Music Festival";
const eventDate = "15 June 2026";

let availableSeats = 50;

// Display Event Details

function displayEvent() {

    document.getElementById("eventInfo").innerHTML = `
        <strong>Event:</strong> ${eventName}<br>
        <strong>Date:</strong> ${eventDate}<br>
        <strong>Available Seats:</strong> ${availableSeats}
    `;
}

// Register Seat

function registerSeat() {

    if(availableSeats > 0){

        availableSeats--;

        displayEvent();

        alert("Registration Successful");
    }
    else{

        alert("No Seats Available");
    }
}

// Initial Display

displayEvent();