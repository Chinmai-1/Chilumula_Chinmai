// Event List

const events = [

    {
        name: "Music Festival",
        date: "2026-06-15",
        seats: 20
    },

    {
        name: "Food Carnival",
        date: "2025-01-10",
        seats: 30
    },

    {
        name: "Sports Meet",
        date: "2026-07-01",
        seats: 0
    },

    {
        name: "Dance Competition",
        date: "2026-08-20",
        seats: 15
    }

];

const container =
    document.getElementById("eventContainer");


// Display Events

events.forEach((event,index)=>{

    const today = new Date();

    const eventDate =
        new Date(event.date);

    // if-else Condition

    if(eventDate > today &&
       event.seats > 0){

        container.innerHTML += `

        <div class="event-card">

            <h3>${event.name}</h3>

            <p>Date: ${event.date}</p>

            <p>
                Available Seats:
                <span id="seat${index}">
                    ${event.seats}
                </span>
            </p>

            <button
                onclick="register(${index})">
                Register
            </button>

        </div>
        `;
    }
});


// Registration

function register(index){

    try{

        if(events[index].seats <= 0){

            throw new Error(
                "No seats available"
            );
        }

        events[index].seats--;

        document.getElementById(
            `seat${index}`
        ).textContent =
            events[index].seats;

        alert(
            "Registration Successful!"
        );

    }

    catch(error){

        alert(error.message);
    }
}