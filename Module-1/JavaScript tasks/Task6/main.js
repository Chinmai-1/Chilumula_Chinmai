// Event Array

const events = [

    {
        name: "Music Festival",
        category: "Music"
    },

    {
        name: "Football Tournament",
        category: "Sports"
    },

    {
        name: "Food Carnival",
        category: "Food"
    }

];


// .push()

events.push({

    name: "Classical Music Night",
    category: "Music"
});

events.push({

    name: "Art Exhibition",
    category: "Art"
});


// Display Function

function displayEvents(eventList){

    const container =
        document.getElementById(
            "eventContainer"
        );

    // .map()

    const cards = eventList.map(event => {

        return `

        <div class="event-card">

            <h3>
                Workshop on ${event.name}
            </h3>

            <p>
                Category:
                ${event.category}
            </p>

        </div>
        `;
    });

    container.innerHTML =
        cards.join("");
}


// .filter()

function showMusicEvents(){

    const musicEvents =
        events.filter(event =>

            event.category === "Music"
        );

    displayEvents(
        musicEvents
    );
}


// Show All Events

function showAllEvents(){

    displayEvents(events);
}


// Initial Load

showAllEvents();