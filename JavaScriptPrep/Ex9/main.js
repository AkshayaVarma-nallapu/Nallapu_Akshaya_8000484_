const loading =
document.getElementById("loading");

const output =
document.getElementById("output");

async function loadEvents()
{
    try
    {
        const response =
        await fetch(
        "https://jsonplaceholder.typicode.com/posts?_limit=5"
        );

        const data =
        await response.json();

        loading.style.display =
        "none";

        let result =
        "<h2>Events</h2>";

        data.forEach(event =>
        {
            result += `
            <b>${event.title}</b>
            <hr>
            `;
        });

        output.innerHTML =
        result;
    }
    catch(error)
    {
        loading.innerHTML =
        "Failed to Load Events";

        console.log(error);
    }
}

loadEvents();