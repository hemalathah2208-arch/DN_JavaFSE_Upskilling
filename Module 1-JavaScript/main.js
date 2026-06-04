// exercise 1 - setup
// just log and show alert when page loads

console.log("Welcome to the Community Portal");

window.addEventListener("load", function () {
  alert("Welcome to the Community Event Portal! 🎉");
  loadPreference();
  fetchEvents(); 
});


// exercise 2
// const for fixed stuff, let for things that change

const portalName = "Local Community Event Portal";
const portalDate = "2025";
let totalSeats = 100; // this will go down when people register

console.log(`Portal: ${portalName} | Year: ${portalDate} | Seats: ${totalSeats}`);


// exercise 5 - objects
// making Event like a blueprint

function Event(id, title, category, city, seats, fee) {
  this.id = id;
  this.title = title;
  this.category = category;
  this.city = city;
  this.seats = seats;
  this.fee = fee;
}

// prototype method - all events share this so no need to write it each time
Event.prototype.checkAvailability = function () {
  if (this.seats > 0) {
    return "✅ " + this.seats + " seats available";
  } else {
    return "❌ Fully booked";
  }
};

// object.entries shows key value pairs - needed for exercise 5
console.log(Object.entries(new Event(1, "Test", "Music", "NY", 5, "₹500")));


// exercise 6 - arrays
// list of all events

let eventsArray = [
  new Event(1, "Music Festival 2025", "Music", "New York", 10, "₹500"),
  new Event(2, "Tech Talk Series",    "Tech",  "Chicago",  5,  "₹300"),
  new Event(3, "Community Food Fair", "Food",  "LA",       20, "Free"),
  new Event(4, "Community Art Show",  "Art",   "New York", 8,  "₹200"),
  new Event(5, "Yoga & Wellness Day", "Food",  "Chicago",  15, "Free"),
];

// spread to copy array without changing original (exercise 10)
let displayedEvents = [...eventsArray];

// map just to get titles - exercise 6
let titles = eventsArray.map(function(ev) {
  return ev.title;
});
console.log("titles:", titles);

// filter only music - exercise 6
let musicOnly = eventsArray.filter(function(ev) {
  return ev.category === "Music";
});
console.log("music events:", musicOnly);


// exercise 7 - dom stuff
// creates and shows event cards on the page

function renderEvents(events) {
  var grid = document.querySelector("#eventCardsGrid");
  grid.innerHTML = "";

  // exercise 3 - loop through and show each event
  events.forEach(function(ev) {
    try {
      // if seats somehow negative throw error
      if (ev.seats < 0) {
        throw new Error("seat count wrong for " + ev.title);
      }

      var card = document.createElement("div");
      card.className = "event-card";
      card.setAttribute("data-category", ev.category);

      // innerHTML is easier than creating every element manually
      card.innerHTML = `
        <div class="event-card-header">
          <h3>${ev.title}</h3>
          <small>📍 ${ev.city}</small>
        </div>
        <div class="event-card-body">
          <p>${ev.checkAvailability()}</p>
          <div class="event-meta">
            <span class="event-badge">${ev.category}</span>
            <span class="seats-badge">${ev.fee}</span>
          </div>
          <button
            class="register-btn"
            id="regBtn-${ev.id}"
            ${ev.seats === 0 ? "disabled" : ""}
            onclick="handleRegisterClick(${ev.id})">
            ${ev.seats === 0 ? "Fully Booked" : "Register →"}
          </button>
        </div>
      `;

      grid.appendChild(card);

    } catch(err) {
      console.error("error making card:", err.message);
    }
  });
}


// exercise 4 - closure
// tracks how many registered per category
// the counts object stays private inside makeRegistrationTracker

function makeRegistrationTracker() {
  var counts = {}; // cant access this from outside - closure keeps it private

  return function(category) {
    counts[category] = (counts[category] || 0) + 1;
    console.log("count by category:", counts);
    return counts[category];
  };
}

var trackRegistration = makeRegistrationTracker(); // gives back the inner function

var globalRegistrationCount = 0;

function updateRegistrationCount() {
  document.getElementById("totalRegistrations").innerText =
    "🎟️ Total Registrations: " + globalRegistrationCount;
}


// exercise 8 - event handling
// runs when someone clicks register on a card

function handleRegisterClick(eventId) {
  var ev = eventsArray.find(function(e) {
    return e.id === eventId;
  });

  if (!ev || ev.seats === 0) return; // stop if no seats

  ev.seats--; // decrement - exercise 2
  totalSeats--;
  globalRegistrationCount++;

  trackRegistration(ev.category); // closure call - exercise 4
  updateRegistrationCount();
  renderEvents(displayedEvents); // re render cards - exercise 7

  alert("✅ Registered for \"" + ev.title + "\"! Seats left: " + ev.seats);
}

// search on keydown - exercise 8
document.querySelector("#searchBox").addEventListener("keydown", function() {
  var q = this.value.toLowerCase();
  displayedEvents = eventsArray.filter(function(ev) {
    return ev.title.toLowerCase().includes(q);
  });
  renderEvents(displayedEvents);
});

// also on input so it works when user pastes text too
document.querySelector("#searchBox").addEventListener("input", function() {
  var q = this.value.toLowerCase();
  displayedEvents = eventsArray.filter(function(ev) {
    return ev.title.toLowerCase().includes(q);
  });
  renderEvents(displayedEvents);
});

// filter by category - called from html buttons
function filterEvents(category) {
  document.querySelectorAll(".filter-btn").forEach(function(btn) {
    btn.classList.remove("active");
    if (btn.innerText.includes(category) || (category === "All" && btn.innerText === "All")) {
      btn.classList.add("active");
    }
  });

  if (category === "All") {
    displayedEvents = [...eventsArray];
  } else {
    displayedEvents = eventsArray.filter(function(ev) {
      return ev.category === category;
    });
  }

  renderEvents(displayedEvents);
}

// onblur phone check - exercise 8
document.getElementById("phone").addEventListener("blur", function() {
  if (this.value && !/^\d{10}$/.test(this.value)) {
    alert("Please enter a valid 10-digit phone number.");
  }
});

// onchange show fee - exercise 8
document.getElementById("feedbackEventSelect").addEventListener("change", function() {
  var fees = { Music: "₹500", Tech: "₹300", Food: "Free" };
  if (this.value) {
    document.getElementById("feeDisplay").innerText = "💰 Event Fee: " + fees[this.value];
  }
});

// keyup char count - exercise 8
document.getElementById("feedbackText").addEventListener("keyup", function() {
  document.getElementById("charCount").innerText = this.value.length + " characters typed";
});

// video ready event - exercise 8
document.getElementById("promoVideo").addEventListener("canplay", function() {
  document.getElementById("videoMsg").innerText = "✅ Video is ready to play!";
});


// exercise 9 - async await
// fetch from mock api with loading spinner

async function fetchEvents() {
  var spinner = document.getElementById("loadingSpinner");
  spinner.style.display = "block";

  try {
    var response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=1");
    var data = await response.json();
    console.log("api response:", data);

    // setTimeout inside promise to simulate delay - exercise 12
    await new Promise(function(resolve) {
      setTimeout(resolve, 1000);
    });

    spinner.style.display = "none";
    renderEvents(eventsArray);
    updateRegistrationCount();

  } catch(err) {
    // catch block same as .catch() - exercise 9
    spinner.style.display = "none";
    console.error("fetch failed:", err);
    renderEvents(eventsArray); // show local events anyway
  }
}

// geolocation - exercise 9
document.getElementById("locationBtn").addEventListener("click", function() {
  var res = document.getElementById("locationResult");
  res.style.display = "block";
  res.innerText = "🔍 Getting your location...";

  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      function(pos) {
        res.innerText = "📍 Lat: " + pos.coords.latitude.toFixed(4) +
          ", Lng: " + pos.coords.longitude.toFixed(4);
      },
      function(err) {
        res.innerText = err.code === 1 ? "❌ Location access denied." : "⚠️ Could not get location.";
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  } else {
    res.innerText = "⚠️ Geolocation not supported in this browser.";
  }
});


// exercise 10 - modern js
// default params + destructuring + spread

function addEvent({ title = "New Event", category = "General", seats = 50, fee = "Free" } = {}) {
  var newId = eventsArray.length + 1;
  var newEv = new Event(newId, title, category, "TBD", seats, fee);
  eventsArray.push(newEv);
  displayedEvents = [...eventsArray];
  renderEvents(displayedEvents);
  console.log("added:", newEv.title);
}

// spread clone example
var cloned = [...eventsArray];
console.log("cloned length:", cloned.length);

// destructuring example - idk why but this is pretty cool ngl
var { title, category, fee } = eventsArray[0];
console.log("destructured:", title, category, fee);


// exercise 11 - forms
// validate before submitting

document.getElementById("registerBtn").addEventListener("click", function() {
  var nameInput = document.getElementById("regName");
  var emailInput = document.getElementById("regEmail");
  var eventInput = document.getElementById("regEvent");
  var ok = true;

  // hide errors first
  document.querySelectorAll(".error-msg").forEach(function(el) {
    el.style.display = "none";
  });

  if (!nameInput.value.trim()) {
    document.getElementById("nameError").style.display = "block";
    ok = false;
  }

  if (!emailInput.value.includes("@")) {
    document.getElementById("emailError").style.display = "block";
    ok = false;
  }

  if (!eventInput.value) {
    document.getElementById("eventError").style.display = "block";
    ok = false;
  }

  if (ok) {
    var confirmDiv = document.getElementById("confirmOutput");
    confirmDiv.style.display = "block";
    confirmDiv.innerText = "🎉 Thanks " + nameInput.value + "! Registered for " + eventInput.value + " event.";

    // exercise 12 - post to mock api
    fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: nameInput.value,
        email: emailInput.value,
        event: eventInput.value
      })
    })
    .then(function(res) { return res.json(); })
    .then(function(data) {
      console.log("post worked, id:", data.id);
    })
    .catch(function(err) {
      console.error("post failed:", err);
    });
  }
});


// exercise 8 - localstorage
// save and load what event type user likes

document.getElementById("prefEvent").addEventListener("change", function() {
  localStorage.setItem("preferredEvent", this.value);
  document.getElementById("prefMsg").innerText = "✅ Preference saved: " + this.value;
});

function loadPreference() {
  var saved = localStorage.getItem("preferredEvent");
  if (saved) {
    document.getElementById("prefEvent").value = saved;
    document.getElementById("prefMsg").innerText = "👋 Welcome back! Preference: " + saved;
  }
}

document.getElementById("clearPrefBtn").addEventListener("click", function() {
  localStorage.clear();
  sessionStorage.clear();
  document.getElementById("prefEvent").value = "";
  document.getElementById("prefMsg").innerText = "🗑️ Preferences cleared!";
});

// warn user before leaving if they typed something in form
window.onbeforeunload = function() {
  if (document.getElementById("regName").value) {
    return "You have unsaved data. Leave anyway?";
  }
};


// exercise 14 - jquery
// using $ for easier dom stuff and animations

$(document).ready(function() {

  // feedback submit with fadeout animation
  $("#submitFeedbackBtn").click(function() {
    var txt = $("#feedbackText").val();

    if (!txt.trim()) {
      alert("Please write your feedback first!");
      return;
    }

    // fadeout then change text then fadein - looks cleaner than just changing text
    $("#submitFeedbackBtn").fadeOut(300, function() {
      $(this).text("✅ Feedback Submitted!").fadeIn(300);
    });
  });

  // show hide event cards
  var showing = true;

  $("#toggleCardsBtn").click(function() {
    if (showing) {
      $("#eventCardsGrid").fadeOut(400);
      $(this).text("Show Events");
    } else {
      $("#eventCardsGrid").fadeIn(400);
      $(this).text("Hide Events");
    }
    showing = !showing;
  });

});

// exercise 13 - debugging
// opened chrome devtools with F12
// used console tab to see if eventsArray loaded correctly
// used network tab to check the fetch GET and POST requests - could see status 201 for post
// added breakpoint on ev.seats-- line in handleRegisterClick to see value before and after
// also logged each step in the form validation to find where it was silently failing

// exercise 14 note - why react or vue
// jquery is fine for small stuff but gets messy in big projects
// react breaks things into components so its easier to reuse and manage
// vue is also good and simpler to learn
// both are faster because they use virtual dom instead of touching real dom every time