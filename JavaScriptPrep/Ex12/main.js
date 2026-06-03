document
.getElementById("registrationForm")
.addEventListener(
"submit",
function(event)
{
    event.preventDefault();

    const name =
    document.getElementById("name").value;

    const email =
    document.getElementById("email").value;

    const message =
    document.getElementById("message");

    message.innerHTML =
    "Submitting... Please Wait";

    const userData =
    {
        name: name,
        email: email
    };

    // Simulate delay

    setTimeout(() =>
    {
        fetch(
        "https://jsonplaceholder.typicode.com/posts",
        {
            method: "POST",

            headers:
            {
                "Content-Type":
                "application/json"
            },

            body:
            JSON.stringify(userData)
        }
        )
        .then(response =>
        response.json())

        .then(data =>
        {
            message.innerHTML =
            `
            Registration Successful!<br>

            User ID:
            ${data.id}
            `;
        })

        .catch(error =>
        {
            message.innerHTML =
            "Registration Failed";

            console.log(error);
        });

    },2000);

});