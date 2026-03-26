const events = [
  {
    name: "Music Concert",
    date: "April 5, 2025 - 7:00 PM",
    location: "Karachi",
    description: "Enjoy live music with top artists."
  },
  {
    name: "Tech Conference",
    date: "April 10, 2025 - 10:00 AM",
    location: "Lahore",
    description: "Explore the latest in technology."
  },
  {
    name: "Art Exhibition",
    date: "April 15, 2025 - 5:00 PM",
    location: "Islamabad",
    description: "Experience modern art displays."
  },
  {
    name: "Food Festival",
    date: "April 20, 2025 - 1:00 PM",
    location: "Karachi",
    description: "Taste delicious cuisines."
  }
];

const container = document.getElementById("eventContainer");
const searchBar = document.getElementById("searchBar");

function displayEvents(eventList) {
  container.innerHTML = "";
  eventList.forEach(event => {
    const card = document.createElement("div");
    card.classList.add("event-card");

    card.innerHTML = `
      <h3>${event.name}</h3>
      <p><strong>Date:</strong> ${event.date}</p>
      <p><strong>Location:</strong> ${event.location}</p>
      <p>${event.description}</p>
      <button>Register</button>
    `;

    container.appendChild(card);
  });
}

// Search filter
searchBar.addEventListener("input", () => {
  const searchValue = searchBar.value.toLowerCase();
  const filtered = events.filter(e =>
    e.name.toLowerCase().includes(searchValue)
  );
  displayEvents(filtered);
});


// Initial load
displayEvents(events);

const toggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
toggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});