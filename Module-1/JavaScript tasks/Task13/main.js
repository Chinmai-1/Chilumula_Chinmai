const dropdown =
document.getElementById(
    "eventPreference"
);

const message =
document.getElementById(
    "message"
);


// Save Preference

function savePreference(){

    const selectedEvent =
    dropdown.value;

    if(selectedEvent === ""){

        alert(
            "Please select an event"
        );

        return;
    }

    // localStorage

    localStorage.setItem(
        "preferredEvent",
        selectedEvent
    );

    message.textContent =
    "Preference Saved Successfully!";
}


// Load Saved Data

window.onload = function(){

    const savedEvent =

    localStorage.getItem(
        "preferredEvent"
    );

    if(savedEvent){

        dropdown.value =
        savedEvent;
    }

    updateVisitCounter();
};


// Clear Data

function clearPreference(){

    localStorage.removeItem(
        "preferredEvent"
    );

    dropdown.value = "";

    message.textContent =
    "Preference Cleared";
}


// sessionStorage Example

function updateVisitCounter(){

    let visits =

    sessionStorage.getItem(
        "visitCount"
    );

    if(visits === null){

        visits = 1;
    }
    else{

        visits =
        Number(visits) + 1;
    }

    sessionStorage.setItem(
        "visitCount",
        visits
    );

    document.getElementById(
        "visitCount"
    ).textContent =

    `Session Visits: ${visits}`;
}