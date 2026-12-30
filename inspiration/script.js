/* MOBILE NAVIGATION */
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

navLinks.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    menuToggle.textContent = "☰";
  });
});

/* AUTOMATIC FOOTER YEAR */
document.getElementById("year").textContent = new Date().getFullYear();

/* SHOW THE 2027 BATCH ENQUIRY ON EVERY PAGE OPEN */
const batchEnquiryDialog = document.getElementById("batchEnquiryDialog");
const batchEnquiryForm = document.getElementById("batchEnquiryForm");

function openBatchEnquiryDialog() {
  if (typeof batchEnquiryDialog.showModal === "function" && !batchEnquiryDialog.open) {
    batchEnquiryDialog.showModal();
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", openBatchEnquiryDialog, { once: true });
} else {
  openBatchEnquiryDialog();
}

document.getElementById("closeBatchDialog").addEventListener("click", function () {
  batchEnquiryDialog.close();
});

document.getElementById("dismissBatchDialog").addEventListener("click", function () {
  batchEnquiryDialog.close();
});

batchEnquiryForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const enquiry = new FormData(batchEnquiryForm);
  const name = enquiry.get("name").trim();
  const phone = enquiry.get("phone").trim();
  const email = enquiry.get("email").trim() || "Not provided";
  const course = enquiry.get("course");
  const message = enquiry.get("message").trim() || "Not provided";
  const subject = "2027 New Batch Enquiry: " + course;
  const body = [
    "Hello INSPIRATION – The Software Trainer,",
    "",
    "I am interested in the 2027 new batches.",
    "",
    "Name: " + name,
    "WhatsApp / Phone: " + phone,
    "Email: " + email,
    "Course of Interest: " + course,
    "",
    "Message:",
    message
  ].join("\n");
  const mailto = "mailto:nishchaygandhi2003@gmail.com" +
    "?subject=" + encodeURIComponent(subject) +
    "&body=" + encodeURIComponent(body);

  batchEnquiryDialog.close();
  window.location.href = mailto;
});

/* MUTED HERO BACKGROUND VIDEO */
const heroVideo = document.getElementById("heroVideo");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function updateHeroVideoPlayback() {
  if (reducedMotion.matches) {
    heroVideo.pause();
    return;
  }

  const playback = heroVideo.play();
  if (playback && typeof playback.catch === "function") {
    playback.catch(function (error) {
      console.warn("The hero background video could not autoplay.", error);
    });
  }
}

updateHeroVideoPlayback();
if (typeof reducedMotion.addEventListener === "function") {
  reducedMotion.addEventListener("change", updateHeroVideoPlayback);
} else {
  reducedMotion.addListener(updateHeroVideoPlayback);
}

/* ON-DEMAND INTRO VIDEO */
const introVideoDialog = document.getElementById("introVideoDialog");
const introVideo = document.getElementById("introVideo");
const openVideoButton = document.getElementById("openVideoButton");
const closeVideoButton = document.getElementById("closeVideoButton");

openVideoButton.addEventListener("click", function () {
  if (typeof introVideoDialog.showModal !== "function") {
    window.open("gemini_generated_video_af4a2b0e.mp4", "_blank", "noopener");
    return;
  }

  introVideoDialog.showModal();
  const playback = introVideo.play();
  if (playback && typeof playback.catch === "function") {
    playback.catch(function (error) {
      console.warn("The intro video could not start automatically.", error);
    });
  }
});

closeVideoButton.addEventListener("click", function () {
  introVideoDialog.close();
});

introVideoDialog.addEventListener("close", function () {
  introVideo.pause();
  introVideo.currentTime = 0;
});

introVideoDialog.addEventListener("click", function (event) {
  if (event.target === introVideoDialog) {
    introVideoDialog.close();
  }
});

/* WORD, IMAGE AND SECTION SCROLL REVEALS */
document.querySelectorAll(".hero h1, .section-title").forEach(function (heading) {
  const textWalker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  let currentTextNode;

  while ((currentTextNode = textWalker.nextNode())) {
    if (currentTextNode.nodeValue.trim()) {
      textNodes.push(currentTextNode);
    }
  }

  textNodes.forEach(function (textNode) {
    const fragment = document.createDocumentFragment();
    let wordIndex = 0;

    textNode.nodeValue.split(/(\s+)/).forEach(function (part) {
      if (!part) {
        return;
      }

      if (/^\s+$/.test(part)) {
        fragment.appendChild(document.createTextNode(part));
        return;
      }

      const word = document.createElement("span");
      word.className = "word-reveal";
      word.style.transitionDelay = Math.min(wordIndex * 18, 360) + "ms";
      word.textContent = part;
      fragment.appendChild(word);
      wordIndex++;
    });

    textNode.parentNode.replaceChild(fragment, textNode);
  });
});

document.querySelectorAll("img").forEach(function (image) {
  image.classList.add("image-reveal");
});

document.querySelectorAll(".course-grid, .method-grid").forEach(function (group) {
  Array.from(group.children).forEach(function (card, index) {
    card.style.setProperty("--reveal-delay", Math.min(index * 90, 360) + "ms");
  });
});

const revealElements = document.querySelectorAll(".reveal, .word-reveal, .image-reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(function (entries, observer) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: "0px 0px -24px 0px"
  });

  revealElements.forEach(function (element) {
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach(function (element) {
    element.classList.add("visible");
  });
}

/* SCROLL PROGRESS, HERO PARALLAX AND BACK TO TOP */
const homeHero = document.querySelector(".hero");
const backToTop = document.getElementById("backToTop");
let scrollUpdatePending = false;

function updateScrollEffects() {
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
  document.documentElement.style.setProperty("--scroll-progress", String(progress));

  if (!reducedMotion.matches) {
    const parallaxOffset = Math.max(-35, Math.min(35, -homeHero.getBoundingClientRect().top * 0.08));
    homeHero.style.setProperty("--hero-parallax", parallaxOffset + "px");
  }

  if (window.scrollY > 450) {
    backToTop.classList.add("visible");
  } else {
    backToTop.classList.remove("visible");
  }

  scrollUpdatePending = false;
}

window.addEventListener("scroll", function () {
  if (!scrollUpdatePending) {
    scrollUpdatePending = true;
    window.requestAnimationFrame(updateScrollEffects);
  }
}, { passive: true });

window.addEventListener("resize", updateScrollEffects);
updateScrollEffects();

backToTop.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

/* COURSE ENQUIRY LINKS */
document.querySelectorAll("[data-course]").forEach(function (link) {
  link.addEventListener("click", function () {
    const course = link.getAttribute("data-course");
    document.getElementById("interest").value = course;
  });
});

/* CONTACT FORM: OPENS A PREPARED EMAIL */
document.getElementById("contactForm").addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const interest = document.getElementById("interest").value;
  const format = document.getElementById("format").value;
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !interest || !message) {
    alert("Please complete all required fields.");
    return;
  }

  const subject = "Website Enquiry: " + interest;

  const body =
    "Hello INSPIRATION – The Software Trainer,\n\n" +
    "I would like to make an enquiry.\n\n" +
    "Name: " + name + "\n" +
    "Email: " + email + "\n" +
    "Area of Interest: " + interest + "\n" +
    "Preferred Format: " + format + "\n\n" +
    "Message:\n" + message + "\n\n" +
    "Regards,\n" + name;

  const mailto =
    "mailto:nishchaygandhi2003@gmail.com" +
    "?subject=" + encodeURIComponent(subject) +
    "&body=" + encodeURIComponent(body);
  window.location.href = mailto;
});

/* LOCAL SITE SEARCH */
const siteSearchForm = document.getElementById("siteSearchForm");
const siteSearchInput = document.getElementById("siteSearch");
const siteSearchResults = document.getElementById("siteSearchResults");
const siteSearchStatus = document.getElementById("siteSearchStatus");
const siteSearchResultList = document.getElementById("siteSearchResultList");
const searchableTargets = Array.from(document.querySelectorAll(
  "main > section, main .course-card, main .method-card"
)).filter(function (target) {
  return !target.matches("section") || !target.querySelector(".course-card, .method-card");
});
let currentSearchMatches = [];

function hideSearchResults() {
  siteSearchResults.hidden = true;
  siteSearchInput.setAttribute("aria-expanded", "false");
}

function goToSearchResult(target) {
  document.querySelectorAll(".search-highlight").forEach(function (element) {
    element.classList.remove("search-highlight");
  });
  target.classList.add("search-highlight");
  target.scrollIntoView({ behavior: "smooth", block: "center" });
  window.setTimeout(function () {
    target.classList.remove("search-highlight");
  }, 2200);
  hideSearchResults();

  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
  menuToggle.textContent = "☰";
}

function updateSearchResults() {
  const query = siteSearchInput.value.trim().toLocaleLowerCase();
  siteSearchResultList.replaceChildren();

  if (!query) {
    currentSearchMatches = [];
    hideSearchResults();
    return;
  }

  currentSearchMatches = searchableTargets.filter(function (target) {
    return target.textContent.toLocaleLowerCase().includes(query);
  });
  siteSearchResults.hidden = false;
  siteSearchInput.setAttribute("aria-expanded", "true");

  if (!currentSearchMatches.length) {
    siteSearchStatus.textContent = "No matches found. Try a course name or topic.";
    return;
  }

  const visibleMatches = currentSearchMatches.slice(0, 7);
  siteSearchStatus.textContent = currentSearchMatches.length > visibleMatches.length
    ? "Showing " + visibleMatches.length + " of " + currentSearchMatches.length + " matches"
    : currentSearchMatches.length + (currentSearchMatches.length === 1 ? " match" : " matches");

  visibleMatches.forEach(function (target, index) {
    const heading = target.querySelector("h1, h2, h3");
    const section = target.matches("section") ? target : target.closest("section");
    const sectionHeading = section && section.querySelector("h1, h2, h3");
    const item = document.createElement("li");
    const button = document.createElement("button");
    const title = document.createElement("span");
    const context = document.createElement("small");

    button.type = "button";
    button.className = "search-result-button";
    title.textContent = heading ? heading.textContent.trim() : "INSPIRATION";
    context.textContent = target.matches("section")
      ? "Page section"
      : (sectionHeading ? sectionHeading.textContent.trim() : "Page content");
    button.append(title, context);
    button.addEventListener("click", function () {
      goToSearchResult(currentSearchMatches[index]);
    });
    item.appendChild(button);
    siteSearchResultList.appendChild(item);
  });
}

siteSearchInput.addEventListener("input", updateSearchResults);
siteSearchForm.addEventListener("submit", function (event) {
  event.preventDefault();
  updateSearchResults();
  if (currentSearchMatches.length) {
    goToSearchResult(currentSearchMatches[0]);
  }
});

siteSearchInput.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    hideSearchResults();
  } else if (event.key === "ArrowDown" && !siteSearchResults.hidden) {
    const firstResult = siteSearchResultList.querySelector("button");
    if (firstResult) {
      event.preventDefault();
      firstResult.focus();
    }
  }
});

document.addEventListener("click", function (event) {
  if (!siteSearchForm.contains(event.target)) {
    hideSearchResults();
  }
});

/* LOCAL INSPIRATION CHAT ASSISTANT */
const chatToggle = document.getElementById("chatToggle");
const chatPanel = document.getElementById("chatPanel");
const chatClose = document.getElementById("chatClose");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatMessages = document.getElementById("chatMessages");

function closeChat() {
  chatPanel.hidden = true;
  chatToggle.setAttribute("aria-expanded", "false");
  chatToggle.setAttribute("aria-label", "Open chat assistant");
  chatToggle.focus();
}

function appendChatMessage(message, sender, action) {
  const bubble = document.createElement("div");
  const paragraph = document.createElement("p");
  bubble.className = "chat-message " + (sender === "user" ? "user-message" : "assistant-message");
  paragraph.textContent = message;
  bubble.appendChild(paragraph);

  if (action) {
    const link = document.createElement("a");
    link.href = action.href;
    link.textContent = action.label;
    if (action.course) {
      link.addEventListener("click", function () {
        document.getElementById("interest").value = action.course;
      });
    }
    if (action.href.charAt(0) === "#") {
      link.addEventListener("click", closeChat);
    }
    bubble.appendChild(link);
  }

  chatMessages.appendChild(bubble);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getChatResponse(message) {
  const query = message.toLocaleLowerCase();

  if (/^(hi|hello|hey|good morning|good afternoon)\b/.test(query)) {
    return { text: "Hello! What would you like to learn about today?" };
  }

  if (/contact|email|phone|whatsapp|reach|call/.test(query)) {
    return {
      text: "You can email nishchaygandhi2003@gmail.com or WhatsApp +91 70147 28365. Online or offline training can be discussed.",
      link: { label: "Open the contact section", href: "#contact" }
    };
  }

  if (/price|pricing|fee|fees|cost|duration|schedule|timing|certificate/.test(query)) {
    return {
      text: "Fees, duration, schedules, and certificates are not listed on this website, so I don't want to guess. Please contact INSPIRATION to discuss the current details.",
      link: { label: "Ask about course details", href: "#contact" }
    };
  }

  const courseTopics = [
    {
      pattern: /web development|website|html|css|javascript/,
      name: "Web Development",
      text: "The Web Development learning area covers HTML, CSS, JavaScript, responsive websites, and interactive pages."
    },
    {
      pattern: /app development|mobile app|application development/,
      name: "App Development",
      text: "App Development introduces app design, interface planning, application logic, and beginner-friendly mobile app projects."
    },
    {
      pattern: /artificial intelligence|machine learning|\bai\b/,
      name: "AI and Machine Learning",
      text: "AI and Machine Learning introduces AI concepts, responsible AI use, data basics, and beginner-friendly activities."
    },
    {
      pattern: /python/,
      name: "Python Programming",
      text: "Python Programming covers fundamentals such as variables, conditions, loops, functions, and small projects."
    },
    {
      pattern: /cybersecurity|cyber security|phishing|password safety/,
      name: "Cybersecurity",
      text: "The Cybersecurity learning area focuses on digital safety, password hygiene, phishing awareness, privacy, and responsible fundamentals."
    },
    {
      pattern: /ui\/ux|design|user experience/,
      name: "Creative and UI/UX Design",
      text: "Creative and UI/UX Design explores visual communication, layouts, colour, user interfaces, and design principles."
    },
    {
      pattern: /data|spreadsheet|productivity tools/,
      name: "Data and Productivity Tools",
      text: "Data and Productivity Tools includes spreadsheets, data organisation, charts, presentations, and digital workflows."
    },
    {
      pattern: /robotics|\biot\b|sensor|automation/,
      name: "Robotics and IoT",
      text: "Robotics and IoT introduces sensors, automation, basic electronics, embedded systems, and connected-device concepts."
    },
    {
      pattern: /institution|school|college|workshop|organisation|organization/,
      name: "Institutional Training",
      text: "Institutional training can be discussed for schools, colleges, educators, and organisations, with topics and format agreed to suit their needs."
    }
  ];

  const courseMatch = courseTopics.find(function (course) {
    return course.pattern.test(query);
  });

  if (courseMatch) {
    return {
      text: courseMatch.text,
      link: { label: "Enquire about " + courseMatch.name, href: "#contact" },
      course: courseMatch.name
    };
  }

  if (/course|courses|offer|learning area|what can i learn/.test(query)) {
    return {
      text: "INSPIRATION offers Web Development, App Development, AI and Machine Learning, Python, Cybersecurity, Creative and UI/UX Design, Data and Productivity Tools, Robotics and IoT, and Institutional Training.",
      link: { label: "Browse all learning areas", href: "#courses" }
    };
  }

  if (/beginner|start|new to|no experience|learn from/.test(query)) {
    return {
      text: "The learning approach is beginner-friendly: understand the basics, practise with guidance, build projects, then review and improve. Tell us which topic interests you to get more specific information.",
      link: { label: "Explore the learning approach", href: "#approach" }
    };
  }

  if (/online|offline|format|location/.test(query)) {
    return {
      text: "Online or offline training may be available by arrangement. Contact INSPIRATION to discuss location, availability, and the format for your needs.",
      link: { label: "Discuss training options", href: "#contact" }
    };
  }

  if (/nishchay|founder|trainer|teacher|educator|about inspiration/.test(query)) {
    return {
      text: "Nishchay Jain is the Founder and Lead Technology Educator at INSPIRATION – The Software Trainer. The focus is practical technology learning and project-based guidance.",
      link: { label: "Meet the educator", href: "#profile" }
    };
  }

  return {
    text: "I can help with course topics, beginner learning, training formats, and contact details. If your question needs a personal answer, send it to the INSPIRATION team.",
    link: { label: "Contact INSPIRATION", href: "#contact" }
  };
}

function sendChatMessage(message) {
  const trimmedMessage = message.trim();
  if (!trimmedMessage) {
    return;
  }

  appendChatMessage(trimmedMessage, "user");
  chatInput.value = "";
  const response = getChatResponse(trimmedMessage);
  appendChatMessage(response.text, "assistant", response.link
    ? { href: response.link.href, label: response.link.label, course: response.course }
    : null);
}

chatToggle.addEventListener("click", function () {
  const isOpening = chatPanel.hidden;
  chatPanel.hidden = !isOpening;
  chatToggle.setAttribute("aria-expanded", String(isOpening));
  chatToggle.setAttribute("aria-label", isOpening ? "Close chat assistant" : "Open chat assistant");

  if (isOpening) {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    menuToggle.textContent = "☰";
    chatInput.focus();
  }
});

chatClose.addEventListener("click", closeChat);
chatForm.addEventListener("submit", function (event) {
  event.preventDefault();
  sendChatMessage(chatInput.value);
});

document.querySelectorAll("[data-chat-prompt]").forEach(function (button) {
  button.addEventListener("click", function () {
    sendChatMessage(button.getAttribute("data-chat-prompt"));
    chatInput.focus();
  });
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && !chatPanel.hidden) {
    closeChat();
  }
});