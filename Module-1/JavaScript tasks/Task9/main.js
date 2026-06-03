const API_URL =
"https://jsonplaceholder.typicode.com/users";


// Display Events

function displayEvents(data){

    const container =
    document.getElementById(
        "eventContainer"
    );

    container.innerHTML = "";

    data.forEach(user => {

        container.innerHTML += `

        <div class="event-card">

            <h3>${user.name}</h3>

            <p>
                Email:
                ${user.email}
            </p>

            <p>
                City:
                ${user.address.city}
            </p>

        </div>
        `;
    });
}


// Show Loader

function showLoader(){

    document.getElementById(
        "loader"
    ).style.display = "block";
}


// Hide Loader

function hideLoader(){

    document.getElementById(
        "loader"
    ).style.display = "none";
}


// Using .then() and .catch()

function loadEventsThen(){

    showLoader();

    fetch(API_URL)

    .then(response => response.json())

    .then(data => {

        displayEvents(data);

        hideLoader();
    })

    .catch(error => {

        hideLoader();

        alert(
            "Error Loading Data"
        );

        console.error(error);
    });
}


// Using async/await

async function loadEventsAsync(){

    try{

        showLoader();

        const response =
        await fetch(API_URL);

        const data =
        await response.json();

        displayEvents(data);

        hideLoader();
    }

    catch(error){

        hideLoader();

        alert(
            "Error Loading Data"
        );

        console.error(error);
    }
}