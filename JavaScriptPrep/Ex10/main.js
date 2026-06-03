// const and let

const portalName = "Community Event Portal";

let totalEvents = 3;

// Event Object

const event = {
    name: "Music Fest",
    date: "15-Aug-2026",
    category: "Music"
};

// Destructuring

const { name, date, category } = event;

// Default Parameter

function greetUser(userName = "Guest")
{
    return `Welcome ${userName}`;
}

// Event List

const events = [
    {
        name: "Music Fest",
        category: "Music"
    },
    {
        name: "Dance Show",
        category: "Dance"
    },
    {
        name: "Coding Workshop",
        category: "Education"
    }
];

// Spread Operator

const clonedEvents = [...events];

// Filter Music Events

const musicEvents =
clonedEvents.filter(
event => event.category === "Music"
);

// Display Output

let output = `
<h2>${portalName}</h2>

${greetUser()}<br><br>

Event Name: ${name}<br>
Event Date: ${date}<br>
Category: ${category}<br><br>

Total Events: ${totalEvents}<br><br>

<h3>Music Events</h3>
`;

musicEvents.forEach(event =>
{
    output += `
    ${event.name}<br>
    `;
});

document.getElementById("output")
.innerHTML = output;