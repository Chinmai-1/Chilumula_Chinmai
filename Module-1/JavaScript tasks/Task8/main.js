// Events Array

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
    },

    {
        name: "Art Exhibition",
        category: "Art"
    },

    {
        name: "Classical Music Night",
        category: "Music"
    }

];


// Display Events

function displayEvents(eventList){

    const container =
    document.getElementById(
        "eventContainer"
    );

    container.innerHTML = "";

    eventList.forEach((event,index)=>{

        container.innerHTML += `

        <div class="event-card">

            <h3>${event.name}</h3>

            <p>
                Category:
                ${event.category}
            </p>

            <button
             onclick="registerEvent('${event.name}')">
             Register
            </button>

        </div>
        `;
    });
}


// onclick

function registerEvent(eventName){

    alert(
        `Successfully Registered for ${eventName}`
    );
}


// onchange

function filterEvents(){

    const selectedCategory =
    document.getElementById(
        "categoryFilter"
    ).value;

    if(selectedCategory === "All"){

        displayEvents(events);

        return;
    }

    const filteredEvents =
    events.filter(event =>

        event.category === selectedCategory
    );

    displayEvents(filteredEvents);
}


// keydown

function searchEvent(){

    setTimeout(()=>{

        const keyword =
        document.getElementById(
            "searchBox"
        ).value.toLowerCase();

        const results =
        events.filter(event =>

            event.name
            .toLowerCase()
            .includes(keyword)
        );

        displayEvents(results);

    },0);
}


// Initial Load

displayEvents(events);