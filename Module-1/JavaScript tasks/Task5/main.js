// Event Class

class Event {

    constructor(name, category, date, seats){

        this.name = name;
        this.category = category;
        this.date = date;
        this.seats = seats;
    }
}


// Prototype Method

Event.prototype.checkAvailability = function(){

    if(this.seats > 0){

        return "Seats Available";
    }

    return "Fully Booked";
};


// Create Objects

const event1 = new Event(
    "Music Festival",
    "Music",
    "15 June 2026",
    50
);

const event2 = new Event(
    "Football Tournament",
    "Sports",
    "20 July 2026",
    0
);


// Store in Array

const events = [event1, event2];


// Display Data

const container =
document.getElementById(
    "eventContainer"
);

events.forEach(event => {

    let objectInfo = "";

    // Object.entries()

    Object.entries(event).forEach(
        ([key,value]) => {

        objectInfo += `
            <li>
                <strong>${key}</strong> :
                ${value}
            </li>
        `;
    });

    container.innerHTML += `

    <div class="event-card">

        <h3>${event.name}</h3>

        <p>
            Status:
            <strong>
            ${event.checkAvailability()}
            </strong>
        </p>

        <div class="object-data">

            <h4>Object Properties</h4>

            <ul>
                ${objectInfo}
            </ul>

        </div>

    </div>
    `;
});