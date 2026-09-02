const missions = [
  {
    id: 1,
    title: "HTTPS Basics",
    question: "What does HTTPS stand for?",
    correct: "A",
    xp: 10,
    options: [
      "Hyper Text Transfer Protocol Secure",
      "High Transfer Text Protection System",
      "Hyper Tool Transfer Protection Secure",
      "Hyper Transfer Protocol Security Service"
    ]
  },

  {
    id: 2,
    title: "SQL Injection",
    question: "Which attack targets databases through user input?",
    correct: "B",
    xp: 20,
    options: [
      "DDoS",
      "SQL Injection",
      "ARP Spoofing",
      "Phishing"
    ]
  },

  {
    id: 3,
    title: "XSS",
    question: "What does XSS stand for?",
    correct: "C",
    xp: 20,
    options: [
      "Extra Security System",
      "XML Secure Service",
      "Cross Site Scripting",
      "Cross Server Security"
    ]
  },

  {
  id: 4,
  title: "Phishing",
  question: "Which attack tricks users into revealing passwords?",
  correct: "D",
  xp: 30,
  options: [
    "SQL Injection",
    "DDoS",
    "Brute Force",
    "Phishing"
  ]
}
];

export default missions;