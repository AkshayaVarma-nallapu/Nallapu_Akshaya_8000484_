const events = [
    {
        name: "Music Fest",
        seats: 50,
        upcoming: true
    },
    {
        name: "Dance Show",
        seats: 0,
        upcoming: true
    },
    {
        name: "Old Event",
        seats: 20,
        upcoming: false
    }
];

let output = "<h2>Valid Events</h2>";

events.forEach(event => {

    if(event.upcoming && event.seats > 0)
    {
        output += `
        Event Name: ${event.name}<br>
        Seats Available: ${event.seats}<br><br>
        `;
    }
});

document.getElementById("events").innerHTML = output;

function register(event)
{
    try
    {
        if(event.seats <= 0)
        {
            throw new Error(
                "No seats available for " + event.name
            );
        }

        event.seats--;

        console.log(
            "Registration Successful for " +
            event.name
        );
    }
    catch(error)
    {
        console.log(error.message);
    }
}

register(events[0]);
register(events[1]);