const form =
document.getElementById(
    "registrationForm"
);

form.addEventListener(
    "submit",
    function(event){

    // Prevent Page Refresh

    event.preventDefault();

    // Clear Previous Errors

    document.getElementById(
        "nameError"
    ).textContent = "";

    document.getElementById(
        "emailError"
    ).textContent = "";

    document.getElementById(
        "eventError"
    ).textContent = "";

    document.getElementById(
        "successMessage"
    ).textContent = "";

    // form.elements

    const name =
    form.elements["name"].value.trim();

    const email =
    form.elements["email"].value.trim();

    const selectedEvent =
    form.elements["event"].value;

    let isValid = true;

    // Validation

    if(name === ""){

        document.getElementById(
            "nameError"
        ).textContent =
        "Name is required";

        isValid = false;
    }

    if(email === ""){

        document.getElementById(
            "emailError"
        ).textContent =
        "Email is required";

        isValid = false;
    }

    if(selectedEvent === ""){

        document.getElementById(
            "eventError"
        ).textContent =
        "Please select an event";

        isValid = false;
    }

    // Success

    if(isValid){

        document.getElementById(
            "successMessage"
        ).textContent =

        `Registration successful for ${selectedEvent}!`;

        form.reset();
    }

});