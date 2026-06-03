// Constructor Function

function Event(name, category, seats)
{
    this.name = name;
    this.category = category;
    this.seats = seats;
}

// Prototype Method

Event.prototype.checkAvailability = function()
{
    if(this.seats > 0)
    {
        return "Seats Available";
    }
    else
    {
        return "No Seats Available";
    }
};

// Create Objects

const event1 =
new Event("Music Fest", "Music", 50);

const event2 =
new Event("Dance Show", "Dance", 0);

// Display Object Entries

let output = `
<h2>Event Details</h2>
`;

Object.entries(event1).forEach(
([key, value]) =>
{
    output += `${key} : ${value}<br>`;
});

output += `
<br>
Availability :
${event1.checkAvailability()}
<br><br>
`;

Object.entries(event2).forEach(
([key, value]) =>
{
    output += `${key} : ${value}<br>`;
});

output += `
<br>
Availability :
${event2.checkAvailability()}
`;

document.getElementById("output")
.innerHTML = output;