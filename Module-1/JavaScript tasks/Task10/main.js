// const

const events = [

    {
        name: "Music Festival",
        category: "Music",
        location: "Hyderabad"
    },

    {
        name: "Food Carnival",
        category: "Food",
        location: "Vijayawada"
    },

    {
        name: "Football Tournament",
        category: "Sports",
        location: "Visakhapatnam"
    },

    {
        name: "Classical Music Night",
        category: "Music",
        location: "Tirupati"
    }

];


// Default Parameter

function displayEvents(eventList = events){

    const container =
    document.getElementById(
        "eventContainer"
    );

    container.innerHTML = "";

    eventList.forEach(event => {

        // Destructuring

        const {
            name,
            category,
            location
        } = event;

        container.innerHTML += `

        <div class="event-card">

            <h3>${name}</h3>

            <p>
                Category:
                ${category}
            </p>

            <p>
                Location:
                ${location}
            </p>

        </div>
        `;
    });
}


// Spread Operator

function showMusicEvents(){

    const copiedEvents = [...events];

    const musicEvents =
    copiedEvents.filter(event =>

        event.category === "Music"
    );

    displayEvents(musicEvents);
}


// Arrow Function

const showAllEvents = () => {

    displayEvents();
};


// Initial Load

displayEvents();