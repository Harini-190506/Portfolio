export const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export const socialLinks = [
  { label: "GitHub", href: "https://github.com/Harini-190506" },
  { label: "LinkedIn", href: "https://linkedin.com/in/jayaharini-sivaraj/" },
  { label: "LeetCode", href: "https://leetcode.com/u/Jayaharini-19/" },
];

export const skills = [
  { category: "Frontend", items: ["HTML", "CSS3", "JavaScript"] },
  { category: "Programming languages", items: ["C", "Java", "Python", "SQL"] },
  { category: "Tools", items: ["Power BI", "MongoDB", "GitHub"] },
];

export const interests = ["Machine Learning", "Database Management Systems"];

export const projects = [
  {
    number: "01",
    id: "purchase-prediction",
    name: "Purchase Prediction System",
    subtitle: "Customer behaviour · Classification",
    summary:
      "A Streamlit machine learning application that predicts a customer's subscription likelihood from age, product category, purchase amount, season, review rating, and previous purchases.",
    methods: ["Python", "Random Forest"],
    visual: "01 / CUSTOMER BEHAVIOUR",
    image: "Purchase Prediction System.png",
    imageRatio: "1.5",
    github: "https://github.com/Harini-190506/purchase-prediction-system",
    details: {
      overview:
        "A decision-support dashboard that turns six customer and purchase attributes into a subscription prediction.",
      approach:
        "The app trains a Random Forest classifier, applies SMOTE when needed to balance the training classes, and scales the input features before prediction. The interface collects age, product category, purchase amount, season, review rating, and previous purchases.",
      outcome:
        "Users receive a subscription result with confidence, model performance metrics, and interactive charts for reviewing the customer data and prediction.",
    },
  },
  {
    number: "02",
    id: "careersyncai",
    name: "CareerSyncAI",
    subtitle: "Career guidance · Predictive modeling",
    summary:
      "A full-stack career guidance platform that combines student profiles, aptitude assessments, Random Forest career prediction, semantic ranking, roadmaps, and college recommendations.",
    methods: ["React", "Node.js", "Express", "MongoDB", "Random Forest", "SentenceTransformer"],
    visual: "02 / CAREER PATHWAYS",
    image: "CareerSyncAI.jpeg",
    imageRatio: "1.581",
    github: "https://github.com/Jayesh-2005/CareerSyncAI",
    details: {
      overview:
        "A student-focused career guidance platform that converts academic profiles and assessment responses into eligible career suggestions.",
      approach:
        "Students register, complete academic profiles, and take dynamically generated assessments. The backend uses a Random Forest model, semantic similarity, and eligibility checks to rank careers, then connects suitable courses to career details and Tamil Nadu college data.",
      outcome:
        "The dashboard presents career results, assessment history, course details, a milestone roadmap, college options, profile settings, and feedback tools.",
    },
  },
  {
    number: "03",
    id: "tarjama",
    name: "Tarjama",
    subtitle: "Arabic translator · OCR extraction",
    summary:
      "A Flask-based Arabic language application for text translation, Arabic/English audio transcription, image OCR, and structured receipt-field extraction.",
    methods: ["Python", "Flask", "Google Translator", "Tesseract", "SpeechRecognition", "MongoDB"],
    visual: "03 / LANGUAGE & TEXT",
    image: "Arabic Transalator.png",
    imageRatio: "1.777",
    github: "https://github.com/Harini-190506/Arabic-Translator",
    details: {
      overview:
        "A multilingual assistance platform for translating Arabic text, transcribing speech, reading images, and extracting receipt information.",
      approach:
        "The Flask backend accepts text and a target language, transcribes uploaded audio with Google speech recognition, performs Tesseract OCR, and uses image preprocessing plus heuristics to extract receipt fields.",
      outcome:
        "Users can translate text into Tamil, English, Hindi, French, German, or Japanese; transcribe audio; extract OCR text; and review structured patient, date, doctor, hospital, medicine, and notes data from receipts.",
    },
  },
  {
    number: "04",
    id: "aadhavan-agencies",
    name: "Aadhavan Agencies",
    subtitle: "Wholesale grocery ERP · Full-stack web",
    summary:
      "A full-stack wholesale grocery ERP with role-based customer/admin flows, product and order management, status-driven stock changes, low-stock monitoring, dashboards, and an AI chat assistant.",
    methods: [
      "React",
      "Express",
      "MongoDB",
      "FastAPI",
    ],
    visual: "04 / WHOLESALE ERP",
    image: "Aadhavan agencies.png",
    imageRatio: "2.111",
    github: "https://github.com/JamunadeviG/aadhavanAgencies",
    liveUrl: "https://aadhavanagencieserp.netlify.app/",
    details: {
      overview:
        "A centralized wholesale grocery ERP for coordinating products, customer orders, stock activity, and operational insights.",
      approach:
        "A React frontend communicates with an Express/MongoDB backend for authentication, product CRUD, carts, orders, users, offers, and status updates. The server deducts stock when an order is shipped or delivered and restores it when cancelled; the frontend also includes bulk stock helpers and localStorage history fallback.",
      outcome:
        "Customers can browse products, place orders, and track deliveries, while administrators can manage products, users, offers, order statuses, low-stock data, and dashboard charts. A separate FastAPI service provides a Qwen-based chat assistant.",
    },
  },
];

export const education = [
  {
    number: "01",
    institution: "Kongu Engineering College",
    qualification: "B.Tech — Artificial Intelligence and Machine Learning",
    dates: "2023 – 2027",
    detail: "CGPA: 7.91 (Until 7th Semester)",
  },
  {
    number: "02",
    institution:
      "Bannari Amman Vidya Nikethan Matric Higher Secondary School",
    qualification: "HSLC",
    dates: "2022 – 2023",
    detail: "Percentage: 91%",
  },
];

export const certifications = [
  {
    name: "Oracle APEX Cloud Developer",
    detail: "Successfully completed · Score: 70%",
    href: "/Oracle%20certificate.pdf",
  },
  {
    name: "Java SE 17 Developer",
    detail: "Successfully completed · Score: 70%",
    href: "/JAVA%20SE17.pdf",
  },
];

export const contact = {
  phone: "+91 8838593077",
  email: "jayaharini15@gmail.com",
  location: "Erode, Tamil Nadu",
};
