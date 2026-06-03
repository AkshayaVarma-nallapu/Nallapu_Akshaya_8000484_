let events = [];

// Function to add event
function addEvent(name, category)
{
    events.push({
        name: name,
        category: category
    });
}

// Function to register user
function registerUser(userName, eventName)
{
    return `${userName} registered for ${eventName}`;
}

// Function to filter events
function filterEventsByCategory(category)
{
    return events.filter(
        event => event.category === category
    );
}

// Closure
function registrationCounter()
{
    let count = 0;

    return function()
    {
        count++;
        return count;
    };
}

const counter = registrationCounter();

// Add Events
addEvent("Music Fest", "Music");
addEvent("Dance Show", "Dance");
addEvent("Coding Workshop", "Education");

// Register Users
let reg1 = registerUser(
    "Akshaya",
    "Music Fest"
);

let reg2 = registerUser(
    "Varma",
    "Coding Workshop"
);

// Filter Function
function displayEvents(eventList)
{
    let result = "";

    eventList.forEach(event =>
    {
        result += `
        Event Name: ${event.name}<br>
        Category: ${event.category}<br><br>
        `;
    });

    return result;
}

// Callback Function
function performFilter(callback)
{
    return callback("Music");
}

let musicEvents =
performFilter(filterEventsByCategory);

// Output
document.getElementById("output")
.innerHTML =
`
<h2>Registrations</h2>

${reg1}<br>
${reg2}<br><br>

Total Registrations:
${counter()}<br>

Total Registrations:
${counter()}<br><br>

<h2>Music Events</h2>

${displayEvents(musicEvents)}
`;