document
.getElementById("registrationForm")
.addEventListener(
"submit",
function(event)
{
    event.preventDefault();

    const form = event.target;

    const name =
    form.elements["username"].value;

    const email =
    form.elements["email"].value;

    const selectedEvent =
    form.elements["event"].value;

    const errorDiv =
    document.getElementById("error");

    const successDiv =
    document.getElementById("success");

    errorDiv.innerHTML = "";
    successDiv.innerHTML = "";

    if(name === "")
    {
        errorDiv.innerHTML =
        "Please enter your name";

        return;
    }

    if(email === "")
    {
        errorDiv.innerHTML =
        "Please enter your email";

        return;
    }

    if(selectedEvent === "")
    {
        errorDiv.innerHTML =
        "Please select an event";

        return;
    }

    successDiv.innerHTML =
    `
    Registration Successful!<br>

    Name: ${name}<br>

    Email: ${email}<br>

    Event: ${selectedEvent}
    `;
});