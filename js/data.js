// data.js

const siteData = {
  home: `
    <section class="hero">
      <h2>Quality Education for a Bright Future</h2>
      <p>Join our coaching programs and achieve success in your career and studies.</p>
    </section>
  `,
  about: `
    <section>
      <h2>About Our Coaching Center</h2>
      <p>We are a professional coaching center focused on helping students succeed in competitive exams and academics. Our experienced faculty and structured courses provide the best support.</p>
    </section>
  `,
  courses: `
    <section>
      <h2>Our Courses</h2>
      <div id="courses-list"></div>
    </section>
  `,
  admission: `
    <section>
      <h2>Steps to Admission</h2>
      <ol id="admission-steps"></ol>
    </section>
  `,
  contact: `
  <section>
    <h2>Get in Touch</h2>
    <form id="contact-form" name="contact" method="POST" data-netlify="true">
      <input type="hidden" name="form-name" value="contact">

      <label>Name:</label>
      <input type="text" name="name" required>
      
      <label>Email:</label>
      <input type="email" name="email" required>
      
      <label>Message:</label>
      <textarea name="message" required></textarea>
      
      <button type="submit">Send</button>
    </form>

    <p><b>Phone:</b> <span id="contact-phone"></span></p>
    <p><b>Email:</b> <span id="contact-email"></span></p>
    <p><b>Address:</b> <span id="contact-address"></span></p>
    <p><a id="contact-whatsapp" target="_blank">Chat with us on WhatsApp</a></p>
    <iframe id="contact-map" width="100%" height="250" style="border:0;" allowfullscreen loading="lazy"></iframe>
  </section>
`,
};

// Courses list
const courses = [
  {
    title: "Mathematics Coaching",
    description: "For classes 9–12",
    duration: "1 Year",
    fee: "₹15,000",
  },
  {
    title: "Science Coaching",
    description: "Physics, Chemistry, Biology",
    duration: "1 Year",
    fee: "₹20,000",
  },
  {
    title: "Competitive Exam Prep",
    description: "IIT-JEE, NEET, Banking",
    duration: "6–12 Months",
    fee: "₹50,000",
  },
  {
    title: "Foundation Courses",
    description: "For classes 6–8",
    duration: "1 Year",
    fee: "₹10,000",
  },
];

// Admission steps
const admissionSteps = [
  "Visit our coaching center or contact us via phone/WhatsApp.",
  "Fill out the admission form.",
  "Submit required documents (ID, marksheets).",
  "Pay admission/tuition fees at the office.",
  "Receive your admission confirmation slip.",
];

// Contact info
const contactInfo = {
  phone: "+91-9876543210",
  email: "info@coachingcenter.com",
  address: "123 Main Road, City, State",
  whatsapp:
    "https://wa.me/919876543210?text=Hi%20I%20want%20to%20know%20about%20admission",
  mapEmbed: "https://www.google.com/maps/embed?pb=...", // replace with real embed
};
