const events = [];

// Add events using push()

events.push({
    name: "Music Fest",
    category: "Music"
});

events.push({
    name: "Dance Show",
    category: "Dance"
});

events.push({
    name: "Workshop on Baking",
    category: "Music"
});

// Filter only Music events

const musicEvents = events.filter(
    event => event.category === "Music"
);

// Format display cards using map()

const displayCards = musicEvents.map(
    event => `Event: ${event.name}`
);

// Display output

let output = `
<h2>Music Events</h2>
`;

displayCards.forEach(card =>
{
    output += `${card}<br><br>`;
});

document.getElementById("output")
.innerHTML = output;