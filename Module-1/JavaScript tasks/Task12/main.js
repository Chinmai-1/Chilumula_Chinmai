const form =
document.getElementById(
    "registrationForm"
);

const loader =
document.getElementById(
    "loader"
);

const message =
document.getElementById(
    "message"
);


// Form Submit

form.addEventListener(
    "submit",
    function(event){

    event.preventDefault();

    sendRegistration();
});


// Send Data

function sendRegistration(){

    const registrationData = {

        name:
        document.getElementById(
            "name"
        ).value,

        email:
        document.getElementById(
            "email"
        ).value,

        event:
        document.getElementById(
            "eventName"
        ).value
    };

    loader.style.display = "block";

    message.textContent = "";

    // Simulate Delay

    setTimeout(()=>{

        fetch(
        "https://jsonplaceholder.typicode.com/posts",

        {
            method:"POST",

            headers:{
                "Content-Type":
                "application/json"
            },

            body:JSON.stringify(
                registrationData
            )
        })

        .then(response => {

            if(!response.ok){

                throw new Error(
                    "Server Error"
                );
            }

            return response.json();
        })

        .then(data => {

            loader.style.display =
            "none";

            message.className =
            "success";

            message.textContent =

            "Registration Successful!";

            console.log(data);

            form.reset();
        })

        .catch(error => {

            loader.style.display =
            "none";

            message.className =
            "error";

            message.textContent =

            "Registration Failed";

            console.error(error);
        });

    },2000);
}