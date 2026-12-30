const trainers = [
  {
    number: 1,
    photo: "../mamber/0%20Founder%20%26%20Lead%20Technology%20Educator.jpeg",
    name: "Nishchay Jain",
    role: "Founder & Lead Full-Stack Trainer",
    company: "INSPIRATION | The Software Trainer",
    experience: "3+ Years",
    expertise: "Full-Stack Web Development (HTML, CSS, JS, React, PHP, MySQL)",
    bio: "Founder of INSPIRATION and a passionate full-stack developer dedicated to turning beginners into industry-ready coders through hands-on, project-based learning."
  },
  {
    number: 2,
    photo: "../mamber/2girl.png",
    name: "Aayushi Jain",
    role: "CEO & Senior Python & AI Trainer",
    company: "INSPIRATION | The Software Trainer",
    experience: "4+ Years",
    expertise: "Python, Machine Learning, Generative AI & Data Science",
    bio: "Specializes in simplifying complex Python concepts and AI workflows into practical, beginner-friendly modules focused on real-world automation and problem solving."
  },
  {
    number: 3,
    photo: "../mamber/3boy.png",
    name: "Rohan Verma",
    role: "Frontend & UI/UX Specialist",
    company: "INSPIRATION | The Software Trainer",
    experience: "3+ Years",
    expertise: "UI/UX Design, Figma, Tailwind CSS & Modern JavaScript",
    bio: "Helps students bridge the gap between clean visual design and responsive frontend code, emphasizing user experience, wireframing, and pixel-perfect interfaces."
  },
  {
    number: 4,
    photo: "../mamber/4girl.png",
    name: "Ananya Patel",
    role: "Mobile App Development Trainer",
    company: "INSPIRATION | The Software Trainer",
    experience: "2+ Years",
    expertise: "Flutter, React Native, Firebase & Android/iOS Deployment",
    bio: "Guides aspiring developers from basic app architecture to publishing functional cross-platform mobile applications with real-time cloud backends."
  },
  {
    number: 5,
    photo: "../mamber/5boy.png",
    name: "Vikram Singh",
    role: "Cybersecurity & Ethical Hacking Mentor",
    company: "INSPIRATION | The Software Trainer",
    experience: "4+ Years",
    expertise: "Network Security, Ethical Hacking, OWASP & Linux Fundamentals",
    bio: "Brings practical security insights to the classroom, teaching students how modern applications are secured against vulnerabilities and real-world cyber threats."
  },
  {
    number: 6,
    photo: "../mamber/6girl.png",
    name: "Sneha Joshi",
    role: "Backend & Database Architecture Trainer",
    company: "INSPIRATION | The Software Trainer",
    experience: "3+ Years",
    expertise: "Node.js, PHP (Laravel), REST APIs, MySQL & MongoDB",
    bio: "Focuses on building strong server-side foundations, helping learners design scalable APIs, manage relational databases, and handle authentication securely."
  },
  {
    number: 7,
    photo: "../mamber/7boy.png",
    name: "Arjun Mehta",
    role: "React & Modern Web Trainer",
    company: "INSPIRATION | The Software Trainer",
    experience: "3+ Years",
    expertise: "React.js, Vite, State Management & Performance Optimization",
    bio: "Trains students to build fast, interactive single-page web applications using component-driven architecture and modern JavaScript best practices."
  },
  {
    number: 8,
    photo: "../mamber/8girl.png",
    name: "Kavya Nair",
    role: "Computer Science & Logic Mentor",
    company: "INSPIRATION | The Software Trainer",
    experience: "2+ Years",
    expertise: "C, C++, Data Structures, Algorithms & Problem Solving",
    bio: "Builds rock-solid programming fundamentals and logical thinking so beginners feel confident tackling coding challenges, interviews, and advanced frameworks."
  },
  {
    number: 9,
    photo: "../mamber/9boy.png",
    name: "Siddharth Rao",
    role: "Cloud, Git & Deployment Trainer",
    company: "INSPIRATION | The Software Trainer",
    experience: "3+ Years",
    expertise: "Git/GitHub, Vercel, Netlify, Firebase & Basic DevOps",
    bio: "Teaches students the complete lifecycle of taking a project from local VS Code to live production, focusing on version control, hosting, and collaborative workflows."
  },
  {
    number: 10,
    photo: "../mamber/10girl.png",
    name: "Dhruvi Jain",
    role: "Robotics & IoT Concepts Trainer",
    company: "INSPIRATION | The Software Trainer",
    experience: "2+ Years",
    expertise: "Robotics & IoT Concepts",
    bio: "Introduces learners to Robotics & IoT concepts through hands-on projects."
  },
];

const trainerGrid = document.getElementById("trainerGrid");
const trainerDialog = document.getElementById("trainerDialog");

function createTrainerCard(trainer) {
  const card = document.createElement("article");
  card.className = "trainer-card";

  const photoWrap = document.createElement("div");
  photoWrap.className = "trainer-photo-wrap";

  const photo = document.createElement("img");
  photo.className = "trainer-photo";
  photo.src = document.body.classList.contains("trainers-page")
    ? trainer.photo
    : trainer.photo.replace("../", "");
  photo.alt = trainer.photoAlt || `Professional portrait of ${trainer.name}`;
  photo.loading = "lazy";
  photoWrap.append(photo);

  if (trainer.photoNote) {
    const photoNote = document.createElement("span");
    photoNote.className = "trainer-photo-note";
    photoNote.textContent = trainer.photoNote;
    photoWrap.append(photoNote);
  }

  const number = document.createElement("span");
  number.className = "trainer-number";
  number.setAttribute("aria-label", `Trainer number ${trainer.number}`);
  number.textContent = String(trainer.number).padStart(2, "0");
  photoWrap.append(number);

  const content = document.createElement("div");
  content.className = "trainer-card-content";

  const name = document.createElement("h3");
  name.textContent = trainer.name;
  content.append(name);

  const role = document.createElement("p");
  role.className = "trainer-role";
  role.textContent = trainer.role;
  content.append(role);

  const company = document.createElement("p");
  company.className = "trainer-company";
  company.textContent = trainer.company;
  content.append(company);

  const experience = document.createElement("p");
  experience.className = "trainer-experience";
  experience.textContent = trainer.experience;
  content.append(experience);

  const expertise = document.createElement("p");
  expertise.className = "trainer-expertise";
  expertise.textContent = trainer.expertise;
  content.append(expertise);

  const button = document.createElement("button");
  button.className = "trainer-view-button";
  button.type = "button";
  button.textContent = "View Profile";
  button.setAttribute("aria-label", `View profile for ${trainer.name}`);
  button.addEventListener("click", function () {
    document.getElementById("trainerDialogName").textContent = trainer.name;
    document.getElementById("trainerDialogRole").textContent = trainer.role;
    document.getElementById("trainerDialogCompany").textContent = trainer.company;
    document.getElementById("trainerDialogExperience").textContent = trainer.experience;
    document.getElementById("trainerDialogExpertise").textContent = trainer.expertise;
    document.getElementById("trainerDialogBio").textContent = trainer.bio;
    trainerDialog.showModal();
  });
  content.append(button);

  card.append(photoWrap, content);
  return card;
}

trainers.forEach(function (trainer) {
  trainerGrid.append(createTrainerCard(trainer));
});

document.getElementById("closeTrainerDialog").addEventListener("click", function () {
  trainerDialog.close();
});

trainerDialog.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && trainerDialog.open) {
    trainerDialog.close();
  }
});

trainerDialog.addEventListener("click", function (event) {
  if (event.target === trainerDialog) {
    trainerDialog.close();
  }
});

