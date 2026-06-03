document.getElementById("registrationForm")
.addEventListener("submit", function(event)
{
    event.preventDefault();

    console.log("Step 1: Form Submitted");

    const name =
    document.getElementById("name").value;

    const email =
    document.getElementById("email").value;

    console.log("Step 2: Input Values Read");

    const payload =
    {
        name: name,
        email: email
    };

    console.log("Step 3: Payload Created");
    console.log(payload);

    debugger;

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
        JSON.stringify(payload)
    })
    .then(response => response.json())

    .then(data =>
    {
        console.log(
        "Step 4: Response Received"
        );

        console.log(data);

        document.getElementById("message")
        .innerHTML =
        `
        Registration Successful!<br>
        User ID: ${data.id}
        `;
    })

    .catch(error =>
    {
        console.log(
        "Step 5: Error Occurred"
        );

        console.log(error);

        document.getElementById("message")
        .innerHTML =
        "Registration Failed";
    });
});