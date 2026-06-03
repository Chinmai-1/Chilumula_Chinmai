// Event Array

const events = [

    {
        name: "Music Festival",
        category: "Music"
    },

    {
        name: "Rock Concert",
        category: "Music"
    },

    {
        name: "Football Tournament",
        category: "Sports"
    },

    {
        name: "Cricket Championship",
        category: "Sports"
    }

];


// addEvent()

function addEvent(name, category){

    events.push({
        name,
        category
    });
}


// registerUser()

function registerUser(eventName){

    try{

        if(!eventName){

            throw new Error(
                "Event name is required"
            );
        }

        alert(
            `Registered for ${eventName}`
        );

    }

    catch(error){

        alert(error.message);
    }
}


// Closure

function registrationCounter(){

    let totalRegistrations = 0;

    return function(){

        totalRegistrations++;

        return totalRegistrations;
    };
}

const countRegistration =
    registrationCounter();


// Higher Order Function

function filterEvents(callback){

    const filtered =
        events.filter(callback);

    displayEvents(filtered);
}


// filterEventsByCategory()

function filterEventsByCategory(category){

    filterEvents(function(event){

        return event.category === category;
    });
}


// Display Events

function displayEvents(eventList){

    const container =
        document.getElementById(
            "eventContainer"
        );

    container.innerHTML = "";

    eventList.forEach(event => {

        const card =
        document.createElement("div");

        card.classList.add(
            "event-card"
        );

        card.innerHTML = `
            <h3>${event.name}</h3>
            <p>
                Category:
                ${event.category}
            </p>

            <button
             onclick="handleRegistration('${event.name}')">
             Register
            </button>
        `;

        container.appendChild(card);
    });
}


// Registration Handler

function handleRegistration(eventName){

    registerUser(eventName);

    const total =
        countRegistration();

    alert(
        `Total Registrations: ${total}`
    );
}


// Show All Events

function showAllEvents(){

    displayEvents(events);
}


// Add New Event

addEvent(
    "Classical Music Night",
    "Music"
);


// Initial Load

showAllEvents();