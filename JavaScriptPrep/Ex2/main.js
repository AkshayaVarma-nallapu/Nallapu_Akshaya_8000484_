const eventName = "Music Fest";
const eventDate = "15-Aug-2026";
let seats = 100;

let output = `
Event Name : ${eventName}<br>
Event Date : ${eventDate}<br>
Available Seats : ${seats}<br>
`;

seats--;

output += `Seats After Registration : ${seats}`;

document.getElementById("result").innerHTML = output;

console.log(output);