// main.js

function loadPage(page) {
  const main = document.getElementById("app");
  main.innerHTML = siteData[page] || "<p>Page not found</p>";

  // Inject dynamic content if needed
  if (page === "courses") {
    const container = document.getElementById("courses-list");
    container.innerHTML = courses
      .map(
        (c) => `
      <div class="course-card">
        <h3>${c.title}</h3>
        <p>${c.description}</p>
        <p><b>Duration:</b> ${c.duration}</p>
        <p><b>Fee:</b> ${c.fee}</p>
      </div>
    `
      )
      .join("");
  }

  if (page === "admission") {
    const container = document.getElementById("admission-steps");
    container.innerHTML = admissionSteps
      .map((s, i) => `<li>${i + 1}. ${s}</li>`)
      .join("");
  }

  if (page === "contact") {
    document.getElementById("contact-phone").textContent = contactInfo.phone;
    document.getElementById("contact-email").textContent = contactInfo.email;
    document.getElementById("contact-address").textContent =
      contactInfo.address;
    document.getElementById("contact-whatsapp").href = contactInfo.whatsapp;
    document.getElementById("contact-map").src = contactInfo.mapEmbed;

    // Handle form submission with AJAX (optional, for smooth UX)
    const form = document.getElementById("contact-form");
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const response = await fetch(form.action, {
        method: form.method,
        body: formData,
        headers: { Accept: "application/json" },
      });
      if (response.ok) {
        alert("Thanks for your message! We'll get back to you soon.");
        form.reset();
      } else {
        alert("Oops! Something went wrong. Please try again.");
      }
    });
  }
}

// Handle navigation
function setupNavigation() {
  document.querySelectorAll("nav a").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const page = link.getAttribute("data-page");
      window.history.pushState({ page }, "", `#${page}`);
      loadPage(page);
    });
  });
}

// Handle back/forward buttons
window.onpopstate = (e) => {
  const page = e.state?.page || "home";
  loadPage(page);
};

document.addEventListener("DOMContentLoaded", () => {
  setupNavigation();
  const initialPage = window.location.hash.replace("#", "") || "home";
  loadPage(initialPage);
  setActiveLink(initialPage);

  // Navbar toggle for mobile
  const menuToggle = document.getElementById("menu-toggle");
  const navbar = document.getElementById("navbar");
  menuToggle.addEventListener("click", () => {
    navbar.classList.toggle("show");
  });

  // Close menu & highlight active tab on click
  document.querySelectorAll("nav a").forEach((link) => {
    link.addEventListener("click", () => {
      const page = link.getAttribute("data-page");
      setActiveLink(page);
      if (window.innerWidth <= 768) {
        navbar.classList.remove("show");
      }
    });
  });
});

// Highlight active tab
function setActiveLink(page) {
  document.querySelectorAll("nav a").forEach((link) => {
    if (link.getAttribute("data-page") === page) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}
