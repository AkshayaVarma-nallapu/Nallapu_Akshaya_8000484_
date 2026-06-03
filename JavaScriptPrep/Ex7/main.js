const events = [
    {
        name: "Music Fest",
        seats: 50
    },
    {
        name: "Dance Show",
        seats: 30
    }
];

// Access DOM element

const container =
document.querySelector("#eventContainer");

// Create Event Cards

events.forEach(event => {

    const card =
    document.createElement("div");

    card.style.border =
    "1px solid black";

    card.style.padding =
    "10px";

    card.style.margin =
    "10px";

    card.innerHTML = `
        <h3>${event.name}</h3>
        <p>Seats Available:
        <span>${event.seats}</span>
        </p>

        <button>
        Register
        </button>

        <button>
        Cancel
        </button>
    `;

    const buttons =
    card.querySelectorAll("button");

    const registerBtn =
    buttons[0];

    const cancelBtn =
    buttons[1];

    const seatDisplay =
    card.querySelector("span");

    // Register

    registerBtn.onclick =
    function() {

        if(event.seats > 0)
        {
            event.seats--;

            seatDisplay.textContent =
            event.seats;
        }
    };

    // Cancel

    cancelBtn.onclick =
    function() {

        event.seats++;

        seatDisplay.textContent =
        event.seats;
    };

    container.appendChild(card);

});