// Tous les textes du portfolio. Changez ce qui est entre guillemets, puis enregistrez (Ctrl+S).
// Photos : mettez le fichier dans "images" et écrivez par exemple "images/moi.jpg".
// Source : profil GitHub github.com/salma-the-creator (README et dépôts publics).
window.CONTENT = {
  "name": "Salma Amdouni",
  "handle": "salma-the-creator",
  "role": "Mobile & web developer",
  "badge": "Open to internships",
  "badgePhoto": "images/salma.jpg",
  "email": "s.amdouni.pro@gmail.com",
  "intro": "Mobile and web developer building Android apps, web platforms and creative digital products.",
  "about": {
    "title": "About me",
    "l1": [
      "Salma Amdouni",
      "Mobile & web developer",
      "Web back-end student (L3)"
    ],
    "l2": [
      "Loves clean UI",
      "Exploring Docker & DevOps",
      "Learning Power BI & R"
    ],
    "end": "keep growing...",
    "caption": "your photo goes here",
    "photo": "",
    "bw": true
  },
  "projects": [
    {
      "art": "bottle",
      "name": "Bloom",
      "slug": "bloom",
      "kind": "Hydration app for Android",
      "year": "2025",
      "role": "Android developer",
      "status": "Source on GitHub",
      "answer": "One app that turns drinking water into a daily routine: quick logging, reminders that arrive on time, charts that show the week, and awards that reward streaks.",
      "built": ["Water logging, reminders and history, stored on the phone with Room and scheduled with WorkManager.", "Stats with charts, awards, a blog of articles and videos from Firebase, and an AI assistant.", "A camera check that rates how clear water looks, plus accounts, profile, themes and three languages."],
      "steps": [["Sign up", "Create an account and set your profile."], ["Log", "Add a glass in one tap."], ["Get reminded", "Reminders arrive through the day."], ["Track", "See your week in charts."], ["Earn", "Unlock awards as you keep going."]],
      "result": "A full Android app in Kotlin, organised in data, domain and presentation layers, with unit tests for the image analysis.",
      "line": "A hydration app: log your water, get reminders, follow your stats and earn awards. In English, French and Arabic.",
      "why": "Drinking enough water is a habit, and habits need gentle nudges and progress you can see. Bloom adds articles, videos and an AI assistant to keep you going.",
      "hard": "Checking water with the camera, on the phone itself: up to three photos are scored for cloudiness, colour and particles, with no native libraries. The app says clearly that it does not replace a lab test.",
      "stack": "Kotlin, Room, WorkManager, Firebase, CameraX, MPAndroidChart",
      "link": "https://github.com/salma-the-creator/Bloom_hydrate_app"
    },
    {
      "art": "ticket",
      "name": "Scolarité",
      "slug": "scolarite",
      "kind": "Student records portal",
      "year": "2026",
      "role": "Back-end developer",
      "status": "Source on GitHub",
      "answer": "A Django portal where each role has its own space: staff manage student files, academic leads manage programmes, modules and enrolments, and students see their own file.",
      "built": ["Data model and screens for programmes, students, modules and enrolments.", "Accounts and roles, with permissions checked on every page, plus a REST API.", "Written docs: technical report, API contract, security review and a deployment checklist."],
      "steps": [["Set up", "Create programmes and modules."], ["Enrol", "Register students and their enrolments."], ["Manage", "Staff update student files."], ["Consult", "Students view their own file."], ["Connect", "Other apps use the REST API."]],
      "result": "The capstone project of my Django module (L3 web back-end), with tests and demo accounts for each role.",
      "line": "A school records portal: programmes, students, modules, enrolments, accounts and roles.",
      "why": "The capstone project of my Django module. Each role sees only what it should: staff, academic leads and students.",
      "hard": "Getting it ready to go live, not just to run: a REST API with a written contract, a security review with check --deploy, tests and a deployment checklist.",
      "stack": "Python, Django 5.2, REST API",
      "link": "https://github.com/salma-the-creator/django_scolarite"
    },
    {
      "art": "tape",
      "name": "DumpSight AI",
      "slug": "dumpsight-ai",
      "kind": "AI waste detection",
      "year": "2026",
      "role": "Developer",
      "status": "Source on GitHub",
      "answer": "Upload an aerial image and get back an annotated copy: boxes around likely dumping sites, a label for each, and a confidence score.",
      "built": ["A Django web app with models, views, templates and tests.", "A detector that sends images to a Roboflow model and draws the results.", "A command-line tool, a simple Gradio interface and a validation report."],
      "steps": [["Upload", "Pick an aerial image."], ["Detect", "The image is sent to the model."], ["Annotate", "Boxes, labels and scores are drawn."], ["Review", "A person checks the flagged sites."]],
      "result": "A working pipeline from image to annotated result, with its limits written down clearly: it needs the internet and does not train a model.",
      "line": "Finds illegal dumping sites in aerial images and marks them with boxes and confidence scores.",
      "why": "Spotting waste from the air by eye is slow. A model can flag likely sites for a person to check.",
      "hard": "Being honest about limits: detection runs on a hosted Roboflow model, so the app documents what it does not do yet.",
      "stack": "Python, Django, Roboflow, Gradio",
      "link": "https://github.com/salma-the-creator/ecosystems-"
    },
    {
      "art": "seed",
      "name": "Green Thumb",
      "slug": "green-thumb",
      "kind": "Plant shop",
      "year": "2025",
      "role": "Front-end developer",
      "status": "Source on GitHub",
      "answer": "A small shop in React: a landing page, plants grouped in a product list, and a cart that follows you from page to page.",
      "built": ["A landing page, a header with the cart count, and a product list.", "A cart where you can add plants, change quantities and remove items.", "One Redux store with a cart slice that keeps every page in sync."],
      "steps": [["Land", "Start on the welcome page."], ["Browse", "Look through the plants."], ["Add", "Put a plant in the cart."], ["Adjust", "Change quantities or remove items."]],
      "result": "A complete shopping flow in React and Redux Toolkit.",
      "line": "A plant shop: a landing page, a product list and a shopping cart.",
      "why": "A small store is a good way to learn how state moves through a React app.",
      "hard": "Keeping the cart in sync on every page, with one Redux store and a cart slice.",
      "stack": "React, Redux, JavaScript",
      "link": "https://github.com/salma-the-creator/Green-Thumb-Plants"
    },
    {
      "art": "game",
      "name": "Flight Home",
      "slug": "flight-home",
      "kind": "Flight booking UI for Android",
      "year": "2025",
      "role": "Android developer",
      "status": "Source on GitHub",
      "answer": "A flight search screen built with Material Design that changes layout with the screen: one panel on phones, two panels on tablets.",
      "built": ["Flight details with airport codes, duration and date, plus horizontal filters.", "A flight list built with RecyclerView.", "Separate layouts for phones, tablets (600dp and wider) and landscape, with a night theme."],
      "steps": [["Search", "See the route, date and duration."], ["Filter", "Narrow the list with filters."], ["Pick", "Choose a flight from the list."], ["View", "On tablets, the ticket opens beside the list."]],
      "result": "An adaptive Android interface that works from phone to tablet with one codebase.",
      "line": "A flight search and ticket screen for Android that adapts to phones and tablets.",
      "why": "One app should feel right on a phone in your hand and on a tablet on the table.",
      "hard": "Two layouts from one codebase: a single list on phones, and on tablets (600dp and wider) a list with the ticket shown beside it.",
      "stack": "Kotlin, Material Design, RecyclerView",
      "link": "https://github.com/salma-the-creator/FLIGHT_HOME"
    }
  ],
  "jobs": [],
  "labels": {
    "navP": "Work",
    "navC": "Contact",
    "hint": "Pull the badge, or tap it to flip",
    "projects": "Five things I built",
    "why": "Why it exists",
    "hard": "The hard part",
    "stack": "Made with",
    "open": "See on GitHub",
    "case": "Read the case study",
    "play": "Play the game",
    "jobs": "Where I've worked",
    "contact": "Say\nhello",
    "copy": "Copy email",
    "copied": "Email copied",
    "by": "Designed and coded by",
    "top": "Back to top",
    "navS": "Stack",
    "navA": "About",
    "cta1": "View my work",
    "cta2": "Get in touch",
    "shelf": "All of them on one shelf",
    "shelfNote": "Tap a book to pull it out.",
    "stack2": "What I build with",
    "stackNote": "Keep scrolling and the layers pile up, from the apps people hold to what keeps them running.",
    "used": "Used in",
    "built": "Built",
    "phrases": "Code, Create, Automate, Analyze, Keep growing",
    "quote": "Code. Create. Automate. Analyze. Keep growing.",
    "photos": "Away from the screen",
    "results": "Proof I finish things",
    "resultsNote": "Competitions, certificates and prizes, each with the project behind it.",
    "services": "Work with me",
    "proof": "Seen in",
    "contactNote": "I'm open to internships, collaborations and interesting projects."
  },
  "samples": {
    "about": true,
    "projects": false,
    "extras": false,
    "stack": false,
    "notes": false,
    "photos": true,
    "jobs": false,
    "receipts": false,
    "services": false
  },
  "meta": [
    {
      "title": "Now",
      "text": "Studying web back-end development and building Android apps"
    },
    {
      "title": "Tools",
      "text": "Kotlin, Django, React, PHP"
    },
    {
      "title": "Status",
      "text": "Open to internships and collaborations"
    }
  ],
  "extras": [
    {
      "name": "Pharmacy",
      "text": "Pharmacy management system with database operations and PDF reports. PHP, MySQL, FPDF.",
      "status": "GitHub",
      "link": "https://github.com/salma-the-creator/pharmacy_management_system"
    },
    {
      "name": "Bibliothèque",
      "text": "Android book manager: add books, browse a list, see details, dark mode that is remembered. Kotlin.",
      "status": "GitHub",
      "link": "https://github.com/salma-the-creator/biblioth-que_app"
    },
    {
      "name": "Bluetooth Toggle",
      "text": "Android app that turns Bluetooth on and off and stays in sync with the system setting. Kotlin, Android 12+.",
      "status": "GitHub",
      "link": "https://github.com/salma-the-creator/bluetoothapp"
    },
    {
      "name": "Centre de formation",
      "text": "Training centre web app built with Laravel. PHP.",
      "status": "GitHub",
      "link": "https://github.com/salma-the-creator/centre-formation-v2"
    },
    {
      "name": "CarDashCam",
      "text": "Dash cam app for Android. Kotlin.",
      "status": "GitHub",
      "link": "https://github.com/salma-the-creator/CarDashCam"
    },
    {
      "name": "Cafena",
      "text": "Coffee shop website. HTML, CSS.",
      "status": "GitHub",
      "link": "https://github.com/salma-the-creator/cafena-shop"
    }
  ],
  "stack": [
    {
      "title": "Mobile",
      "tag": "What people hold",
      "tools": "Kotlin, Flutter, Dart, Android Studio",
      "used": "Bloom, Flight Home, Bibliothèque, Bluetooth Toggle, CarDashCam"
    },
    {
      "title": "Web",
      "tag": "What people see",
      "tools": "HTML, CSS, JavaScript, React, PHP, Laravel",
      "used": "Green Thumb, Pharmacy, Centre de formation, Cafena"
    },
    {
      "title": "Back end",
      "tag": "What answers",
      "tools": "Python, Django, REST APIs",
      "used": "Scolarité, DumpSight AI"
    },
    {
      "title": "Data",
      "tag": "What gets kept and read",
      "tools": "MySQL, SQLite, Room, Firebase, R, Power BI",
      "used": "Bloom, Pharmacy"
    },
    {
      "title": "DevOps & tools",
      "tag": "What gets it online",
      "tools": "Docker, Kubernetes, Git, GitHub Actions, Linux, Nginx, Figma, Postman",
      "used": "Learning now"
    }
  ],
  "notes": [
    {
      "title": "Studies",
      "text": "Web back-end development (L3), with course projects in Django, Laravel, React and Android with Kotlin."
    },
    {
      "title": "How I work",
      "text": "Clean UI first, solid code behind it, and documentation the next person can follow."
    },
    {
      "title": "Right now",
      "text": "Exploring Docker, CI/CD and the cloud, and learning data analysis with Power BI and R."
    }
  ],
  "photos": [
    {
      "text": "at my desk",
      "photo": ""
    },
    {
      "text": "a hackathon or an event",
      "photo": ""
    },
    {
      "text": "with the team",
      "photo": ""
    },
    {
      "text": "a day off",
      "photo": ""
    }
  ],
  "receipts": [],
  "services": [
    {
      "title": "Android apps",
      "text": "Kotlin apps that adapt to phones and tablets, with lists, dark mode and system features.",
      "proof": "Bloom, Flight Home"
    },
    {
      "title": "Web platforms",
      "text": "Back ends with roles, APIs and reports, and front ends people enjoy using.",
      "proof": "Scolarité, Pharmacy"
    },
    {
      "title": "Creative projects",
      "text": "Ideas turned into working demos, from AI detection to playful interfaces.",
      "proof": "DumpSight AI, Green Thumb"
    }
  ],
  "socials": [
    {
      "name": "GitHub",
      "text": "salma-the-creator",
      "link": "https://github.com/salma-the-creator"
    },
    {
      "name": "LinkedIn",
      "text": "Salma Amdouni",
      "link": "https://www.linkedin.com/in/salma-amdouni-aa162731b/"
    }
  ]
};
