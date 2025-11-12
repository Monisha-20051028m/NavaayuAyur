// loads data/events.json and injects into #events-list
document.addEventListener("DOMContentLoaded", async () => {
  const list = document.getElementById("events-list");
  if (!list) return;

  try {
    const res = await fetch("data/events.json");
    const events = await res.json();

    if (!events.length) {
      list.innerHTML = `<div class="text-slate-500">No upcoming events</div>`;
      return;
    }

    list.innerHTML = events.map(ev => `
      <div class="bg-white p-4 rounded-xl shadow flex items-start justify-between">
        <div>
          <div class="font-semibold">${ev.title}</div>
          <div class="text-sm text-slate-500">${ev.date_pretty} • ${ev.location}</div>
          <div class="text-sm text-slate-600 mt-2">${ev.description}</div>
        </div>
        <div class="ml-3 flex flex-col gap-2">
          <button onclick='openEventModal(${JSON.stringify(ev)})' class="bg-emerald-600 text-white px-3 py-2 rounded-lg text-sm">View</button>
        </div>
      </div>
    `).join("");
  } catch (e) {
    console.error(e);
    list.innerHTML = `<div class="text-red-500">Unable to load events</div>`;
  }
});

// open modal with event details
function openEventModal(ev) {
  document.getElementById("eventModalTitle").innerText = ev.title;
  document.getElementById("eventModalDate").innerText = ev.date_pretty + " • " + ev.location;
  document.getElementById("eventModalDesc").innerText = ev.description;
  const img = document.getElementById("eventModalImg");
  img.src = ev.poster;
  img.classList.remove("hidden");
  document.getElementById("eventModal").classList.remove("hidden");
}

function closeEventModal() {
  document.getElementById("eventModal").classList.add("hidden");
}
