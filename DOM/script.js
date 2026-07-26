// find an element
// change an element
// listen for events
// create an element

// tells webpage to wait until the html page is fully loaded before running js
document.addEventListener("DOMContentLoaded", () => {
  // change year using getelementbyid
  const yearSpan = document.getElementById("current-year");
  yearSpan.textContent = new Date().getFullYear();
  //  yearSpan.textContent = 2022

  // listen for click event at the button below
  const backToTopBtn = document.getElementById("backToTopBtn");
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  const navbar = document.querySelector(".navbar");

  window.addEventListener("scroll", () => {
    // give the navbar a shadow when we scroll down
    navbar.classList.toggle("shadow", window.scrollY > 50);

    // reveal the back to the top menu after 400 px
    backToTopBtn.classList.toggle("show", window.scrollY > 400);
  });
  // find many elements and filter the menu
  const chips = document.querySelectorAll(".category-chip");
  const menuColumns = document.querySelectorAll(".menu-col");
  // menu shuffling
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      // 1. Highlight only the clicked chip
      chips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");

      // 2. Which category was clicked? e.g. "all" or "seafood"
      const category = chip.getAttribute("data-filter");

      // 3. Show or hide each menu column
      menuColumns.forEach((col) => {
        const tags = col.getAttribute("data-category");

        if (category === "all" || tags.includes(category)) {
          col.style.display = "block"; // show it
        } else {
          col.style.display = "none"; // hide it
        }
      });
    });
  });

  // read the data inside the modal
  const menuCards = document.querySelectorAll(".menu-card");

  menuCards.forEach((card) => {
    card.addEventListener("click", () => {
      document.getElementById("detailTitle").textContent = card.dataset.title;
      document.getElementById("detailPrice").textContent = card.dataset.price;
      document.getElementById("detailDescShort").textContent =
        card.dataset.short;
      document.getElementById("detailDescLong").textContent = card.dataset.long;

      const img = document.getElementById("detailImg");
      img.src = card.dataset.img;
      img.alt = card.dataset.title;
    });
  });


    const reservationForm = document.getElementById('reservationForm');

    reservationForm.addEventListener('submit', (event) => {
        event.preventDefault();  // don't reload the page!

        // Read the values the user typed / picked
        const name   = document.getElementById('reserveName').value;
        const date   = document.getElementById('reserveDate').value;
        const time   = document.getElementById('reserveTime').value;
        const guests = document.getElementById('reserveGuests').value;

        // Build a booking card on the page (Lesson 7 below)
        addBookingCard(name, date, time, guests);

        // Tidy up: clear the form and close the popup
        reservationForm.reset();
        bootstrap.Modal.getInstance(document.getElementById('bookingModal')).hide();

        alert('Thank you ' + name + '! Table for ' + guests +
              ' booked on ' + date + ' at ' + time + '.');
    });

     /*CREATE new elements
       createElement makes a brand-new element in memory.
       innerHTML fills it with HTML.
       appendChild puts it on the page.
       .remove() deletes it again. */

   function addBookingCard(name, date, time, guests) {
        const list = document.getElementById('active-bookings-list');
        const emptyState = document.getElementById('no-bookings');

        // Swap the "no bookings" message for the bookings list
        emptyState.classList.add('d-none');
        list.classList.remove('d-none');

        // 1. Create the card
        const card = document.createElement('div');
        card.className = 'col-12 col-md-6 col-lg-4 text-start';

        // 2. Fill it (a template string lets us mix in variables with ${ })
        card.innerHTML = `
            <div class="card border p-3 h-100 bg-cream-lowest">
                <h5 class="font-serif text-dark mb-1">${name}</h5>
                <p class="mb-1 text-muted small"><i class="bi bi-calendar"></i> ${date} at ${time}</p>
                <p class="mb-2 text-muted small"><i class="bi bi-people"></i> ${guests} Guests</p>
                <button class="btn btn-sm btn-outline-danger cancel-btn">Cancel</button>
            </div>
        `;

        // 3. Put it on the page
        list.appendChild(card);

        // 4. Make its Cancel button work
        card.querySelector('.cancel-btn').addEventListener('click', () => {
            card.remove();

            // If that was the last booking, show the empty message again
            if (list.children.length === 0) {
                list.classList.add('d-none');
                emptyState.classList.remove('d-none');
            }
        });
    }

    // message for submit contact form
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const name =  document.getElementById('contactName').value;
      alert('Thank you ' + name + '! we received your message.');
      contactForm.reset();

    });

});