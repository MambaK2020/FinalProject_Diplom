document.addEventListener('DOMContentLoaded', () => {
  initEventsPage();
  initHomeEventFilters();
});

function initEventsPage() {
  const eventLists = document.getElementById('events-list');
  if (!eventLists) {
    return;
  }

  const typeSelect = document.getElementById('type');
  const distanceSelect = document.getElementById('distance');
  const categorySelect = document.getElementById('category');

  const eventsStore = [
    {
      title: "INFJ Personality Type - Coffee Shop Meet & Greet",
      description: "Being an INFJ",
      date: new Date(2024, 2, 23, 15),
      image:
        "https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=1037&auto=format&fit=crop",
      type: "offline",
      attendees: 99,
      category: "Hobbies and Passions",
      distance: 50,
    },
    {
      title:
        "NYC AI Users - AI Tech Talks, Demo & Social: RAG Search and Customer Experience",
      description: "New York AI Users",
      date: new Date(2024, 2, 23, 11, 30),
      image:
        "https://images.unsplash.com/photo-1696258686454-60082b2c33e2?q=80&w=870&auto=format&fit=crop",
      type: "offline",
      attendees: 43,
      category: "Technology",
      distance: 25,
    },
    {
      title: "Book 40+ Appointments Per Month Using AI and Automation",
      description: "New Jersey Business Network",
      date: new Date(2024, 2, 16, 14),
      image:
        "https://images.unsplash.com/photo-1674027444485-cec3da58eef4?q=80&w=1032&auto=format&fit=crop",
      type: "online",
      category: "Technology",
      distance: 10,
    },
    {
      title: "Dump writing group weekly meetup",
      description: "Dump writing group",
      date: new Date(2024, 2, 13, 11),
      image:
        "https://plus.unsplash.com/premium_photo-1678453146992-b80d66df9152?q=80&w=870&auto=format&fit=crop",
      type: "online",
      attendees: 77,
      category: "Business",
      distance: 100,
    },
    {
      title:
        "Over 40s, 50s, & 60s Senior Singles Chat, Meet & Dating Community",
      description:
        "Over 40s, 50s, 60s Singles Chat, Meet & Dating Community",
      date: new Date(2024, 2, 14, 11),
      image:
        "https://plus.unsplash.com/premium_photo-1706005542509-a460d6efecb0?q=80&w=870&auto=format&fit=crop",
      type: "online",
      attendees: 140,
      category: "Social Activities",
      distance: 75,
    },
    {
      title: "All Nations - Manhattan Missions Church Bible Study",
      description: "Manhattan Bible Study Meetup Group",
      date: new Date(2024, 2, 14, 11),
      image:
        "https://plus.unsplash.com/premium_photo-1679488248784-65a638a3d3fc?q=80&w=870&auto=format&fit=crop",
      type: "offline",
      category: "Health and Wellbeing",
      distance: 15,
    },
  ];

  function renderEvents(events) {
    eventLists.innerHTML = "";
    if (events.length === 0) {
      eventLists.innerHTML = "<p>No events found</p>";
      return;
    }

    events.forEach((event) => {
      const card = document.createElement("div");
      card.className = "event-card";
      card.innerHTML = `
        <img src="${event.image}" alt="${event.title}" class="event-image"/>
        <div class="event-info">
          <p class="event-date">${event.date.toDateString()} - ${event.date.getHours()}:${String(
        event.date.getMinutes()
      ).padStart(2, "0")}</p>
          <h4 class="event-title">${event.title}</h4>
          <p class="event-category">${event.category} (${event.distance} km)</p>
          <p class="event-attendees">${event.attendees || 0} attendees</p>
        </div>
      `;
      eventLists.appendChild(card);
    });
  }

  function filterEvents() {
    let filtered = [...eventsStore];

    const selectedType = typeSelect.value;
    const selectedDistance = parseInt(distanceSelect.value, 10);
    const selectedCategory = categorySelect.value;

    if (selectedType) {
      filtered = filtered.filter((event) => event.type === selectedType);
    }

    if (!Number.isNaN(selectedDistance)) {
      filtered = filtered.filter((event) => event.distance <= selectedDistance);
    }

    if (selectedCategory) {
      filtered = filtered.filter((event) => event.category === selectedCategory);
    }

    renderEvents(filtered);
  }

  [typeSelect, distanceSelect, categorySelect].forEach((select) => {
    select.addEventListener("change", filterEvents);
  });

  renderEvents(eventsStore);
}

function initHomeEventFilters() {
  const searchInput = document.getElementById("eventFilterInput");
  const tagContainer = document.getElementById("eventFilterTags");
  const hint = document.getElementById("eventFilterHint");
  const emptyState = document.getElementById("eventFilterEmpty");
  const cards = Array.from(document.querySelectorAll("[data-event-card]"));

  if (!searchInput || !tagContainer || !hint || !emptyState || cards.length === 0) {
    return;
  }

  let activeCategory = "all";
  const totalCount = cards.length;

  function updateHint(visibleCount) {
    if (visibleCount === 0) {
      hint.textContent = "No events match your filters yet.";
      emptyState.hidden = false;
      return;
    }

    hint.textContent = `Showing ${visibleCount} of ${totalCount} events`;
    emptyState.hidden = true;
  }

  function applyFilters() {
    const query = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    cards.forEach((card) => {
      const cardCategory = card.dataset.category || "all";
      const text = card.innerText.toLowerCase();

      const matchCategory =
        activeCategory === "all" || cardCategory === activeCategory;
      const matchQuery = !query || text.includes(query);
      const isVisible = matchCategory && matchQuery;

      card.classList.toggle("is-hidden", !isVisible);

      if (isVisible) {
        visibleCount += 1;
      }
    });

    updateHint(visibleCount);
  }

  let debounceId;

  tagContainer.addEventListener("click", (event) => {
    const target = event.target.closest("[data-filter]");
    if (!target) {
      return;
    }

    activeCategory = target.dataset.filter || "all";

    tagContainer
      .querySelectorAll("[data-filter]")
      .forEach((button) => {
        const isActive = button === target;
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
      });

    applyFilters();
  });

  searchInput.addEventListener("input", () => {
    window.clearTimeout(debounceId);
    debounceId = window.setTimeout(applyFilters, 120);
  });

  applyFilters();
}