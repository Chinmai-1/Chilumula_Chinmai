// Events Array

const events = [

    {
        name: "Music Festival",
        category: "Music",
        seats: 50
    },

    {
        name: "Food Carnival",
        category: "Food",
        seats: 30
    },

    {
        name: "Football Tournament",
        category: "Sports",
        seats: 40
    }

];


// querySelector()

const eventContainer =
document.querySelector("#eventContainer");


// Display Events

function displayEvents(){

    eventContainer.innerHTML = "";

    events.forEach((event,index)=>{

        // createElement()

        const card =
        document.createElement("div");

        card.classList.add("event-card");

        card.innerHTML = `

            <h3>${event.name}</h3>

            <p>
                Category:
                ${event.category}
            </p>

            <p>
                Available Seats:
                <span id="seat${index}">
                    ${event.seats}
                </span>
            </p>

            <div class="btn-group">

                <button
                    class="register-btn"
                    onclick="registerEvent(${index})">
                    Register
                </button>

                <button
                    class="cancel-btn"
                    onclick="cancelRegistration(${index})">
                    Cancel
                </button>

            </div>
        `;

        // appendChild()

        eventContainer.appendChild(card);
    });
}


// Register

function registerEvent(index){

    if(events[index].seats > 0){

        events[index].seats--;

        displayEvents();

        alert(
            "Registration Successful!"
        );
    }
    else{

        alert(
            "No seats available"
        );
    }
}


// Cancel

function cancelRegistration(index){

    events[index].seats++;

    displayEvents();

    alert(
        "Registration Cancelled"
    );
}


// Initial Load

displayEvents();