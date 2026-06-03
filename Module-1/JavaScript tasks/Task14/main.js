function findLocation(){

    if(!navigator.geolocation){

        alert(
            "Geolocation is not supported by your browser"
        );

        return;
    }

    navigator.geolocation.getCurrentPosition(

        showPosition,

        showError,

        {
            enableHighAccuracy:true,
            timeout:5000
        }
    );
}


// Success

function showPosition(position){

    const latitude =
    position.coords.latitude;

    const longitude =
    position.coords.longitude;

    document.getElementById(
        "locationInfo"
    ).innerHTML = `

        <h3>Your Location</h3>

        <p>
            Latitude:
            ${latitude}
        </p>

        <p>
            Longitude:
            ${longitude}
        </p>
    `;

    showNearbyEvents();
}


// Nearby Events

function showNearbyEvents(){

    const nearbyEvents = [

        {
            name:"Music Festival",
            place:"City Auditorium"
        },

        {
            name:"Food Carnival",
            place:"Community Hall"
        },

        {
            name:"Art Exhibition",
            place:"Town Gallery"
        }

    ];

    let output =
    "<h3>Nearby Events</h3>";

    nearbyEvents.forEach(event => {

        output += `

        <div class="event-card">

            <strong>
                ${event.name}
            </strong>

            <p>
                Location:
                ${event.place}
            </p>

        </div>
        `;
    });

    document.getElementById(
        "eventInfo"
    ).innerHTML = output;
}


// Error Handling

function showError(error){

    let message = "";

    switch(error.code){

        case error.PERMISSION_DENIED:

            message =
            "Location permission denied.";

            break;

        case error.POSITION_UNAVAILABLE:

            message =
            "Location unavailable.";

            break;

        case error.TIMEOUT:

            message =
            "Location request timed out.";

            break;

        default:

            message =
            "Unknown error occurred.";
    }

    document.getElementById(
        "locationInfo"
    ).innerHTML =

    `<p>${message}</p>`;
}