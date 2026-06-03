const events = [
{
    name:"Music Fest",
    category:"Music"
},
{
    name:"Dance Show",
    category:"Dance"
},
{
    name:"Cricket Tournament",
    category:"Sports"
}
];

const container =
document.getElementById("eventContainer");

function displayEvents(eventList)
{
    container.innerHTML = "";

    eventList.forEach(event => {

        const card =
        document.createElement("div");

        card.style.border =
        "1px solid black";

        card.style.margin =
        "10px";

        card.style.padding =
        "10px";

        card.innerHTML = `
        <h3>${event.name}</h3>
        <p>${event.category}</p>
        <button>Register</button>
        `;

        const btn =
        card.querySelector("button");

        btn.onclick = function()
        {
            alert(
            `Registered for ${event.name}`
            );
        };

        container.appendChild(card);
    });
}

displayEvents(events);

// onchange

document
.getElementById("categoryFilter")
.onchange = function()
{
    const selected =
    this.value;

    if(selected === "All")
    {
        displayEvents(events);
    }
    else
    {
        const filtered =
        events.filter(
        event =>
        event.category === selected
        );

        displayEvents(filtered);
    }
};

// keydown

document
.getElementById("searchBox")
.addEventListener(
"keydown",
function()
{
    setTimeout(() => {

        const searchText =
        this.value.toLowerCase();

        const result =
        events.filter(event =>
        event.name
        .toLowerCase()
        .includes(searchText)
        );

        displayEvents(result);

    },100);
});