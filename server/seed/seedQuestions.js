import dotenv from "dotenv";
import mongoose from "mongoose";
import Question from "../models/Question.js";

dotenv.config();

const questions = [
  // ======================== LOGIC ========================
  {
    category: "logic",
    subSkill: "Truth & Deduction",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 45,
    prompt:
      "Exactly ONE of three servers (Alpha, Beta, Gamma) is down, and exactly ONE server's status log is lying:\n• Alpha logs: 'Beta is down.'\n• Beta logs: 'I am healthy.'\n• Gamma logs: 'Alpha is telling the truth.'\nWhich server is down?",
    options: [
      { id: "A", text: "Alpha", isCorrect: false },
      { id: "B", text: "Beta", isCorrect: true },
      { id: "C", text: "Gamma", isCorrect: false },
      { id: "D", text: "Cannot be determined", isCorrect: false },
    ],
    explanation:
      "If Beta is down, Alpha's log is true, Gamma's log is true, and Beta's log ('I am healthy') is the single lie. If Alpha or Gamma were down, both Alpha and Gamma would be lying (two lies).",
  },
  {
    category: "logic",
    subSkill: "Constraint Ordering",
    type: "single_select",
    difficulty: 4,
    recommendedSeconds: 50,
    prompt:
      "Four engineers (K, L, M, N) sit in seats 1, 2, 3, and 4 from left to right:\n• K sits at one of the ends (Seat 1 or Seat 4).\n• L sits immediately to the left of M.\n• N does NOT sit next to K.\nWhich statement MUST be true?",
    options: [
      { id: "A", text: "K sits in Seat 1", isCorrect: false },
      { id: "B", text: "N sits in Seat 4", isCorrect: false },
      { id: "C", text: "M sits in Seat 3", isCorrect: true },
      { id: "D", text: "L sits in Seat 1", isCorrect: false },
    ],
    explanation:
      "Only two valid arrangements exist: (K, L, M, N) and (N, L, M, K). If LM took (3,4) when K=1, N would be forced next to K in Seat 2. In both valid layouts, L is in Seat 2 and M is always in Seat 3.",
  },

  // ======================== QUANTITATIVE ========================
  {
    category: "quantitative",
    subSkill: "Percentages & Margins",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 35,
    prompt:
      "A fintech platform increases its monthly subscription fee by 25% in Q1, then applies a 20% promotional discount to the new price in Q2. How does the Q2 price compare to the original price?",
    options: [
      { id: "A", text: "5% higher", isCorrect: false },
      { id: "B", text: "5% lower", isCorrect: false },
      { id: "C", text: "Exactly the same (0% change)", isCorrect: true },
      { id: "D", text: "2% lower", isCorrect: false },
    ],
    explanation:
      "Start with $100. After +25% → $125. A 20% discount off $125 removes $25 ($125 × 0.80 = $100), returning to the exact original price.",
  },
  {
    category: "quantitative",
    subSkill: "Work & Rates",
    type: "single_select",
    difficulty: 4,
    recommendedSeconds: 50,
    prompt:
      "ETL Pipeline A can sync a full database backup in 6 hours. Pipeline B can sync it in 4 hours. Both start together at 08:00, but Pipeline A crashes after 1 hour. How much ADDITIONAL time does Pipeline B need to finish the remaining backup alone?",
    options: [
      { id: "A", text: "1 hour 45 minutes", isCorrect: false },
      { id: "B", text: "2 hours 20 minutes", isCorrect: true },
      { id: "C", text: "2 hours 30 minutes", isCorrect: false },
      { id: "D", text: "3 hours 00 minutes", isCorrect: false },
    ],
    explanation:
      "In 1 hour together they complete 1/6 + 1/4 = 5/12 of the job, leaving 7/12. At B's rate of 1/4 per hour, remaining time = (7/12) ÷ (1/4) = 7/3 hours = 2 hours 20 minutes.",
  },

  // ======================== VERBAL ========================
  {
    category: "verbal",
    subSkill: "Reading Precision",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 45,
    prompt:
      "Passage: 'Strict API versioning prevents client apps from breaking during backend upgrades, though maintaining more than two legacy versions simultaneously drains engineering velocity disproportionately.'\nWhich statement best reflects the passage?",
    options: [
      {
        id: "A",
        text: "Legacy API versions should always be deleted immediately on upgrade.",
        isCorrect: false,
      },
      {
        id: "B",
        text: "API versioning protects clients, but supporting excessive concurrent legacy versions carries a steep maintenance cost.",
        isCorrect: true,
      },
      {
        id: "C",
        text: "Engineering velocity improves as more legacy API versions are maintained.",
        isCorrect: false,
      },
      {
        id: "D",
        text: "Strict API versioning eliminates all frontend bugs.",
        isCorrect: false,
      },
    ],
    explanation:
      "The text balances stability benefits against the disproportionate cost of maintaining >2 legacy versions concurrently.",
  },
  {
    category: "verbal",
    subSkill: "Contextual Vocabulary",
    type: "single_select",
    difficulty: 4,
    recommendedSeconds: 35,
    prompt:
      "Complete the sentence with the most precise word:\n'Although the new encryption protocol drastically reduced network payload size, its intense CPU overhead rendered it _______ for low-power IoT sensors.'",
    options: [
      { id: "A", text: "ubiquitous", isCorrect: false },
      { id: "B", text: "impractical", isCorrect: true },
      { id: "C", text: "redundant", isCorrect: false },
      { id: "D", text: "lucrative", isCorrect: false },
    ],
    explanation:
      "'Although' signals a contrast between smaller payloads (positive) and intense CPU drain on low-power devices, making it impractical.",
  },

  // ======================== ANALYTICAL ========================
  {
    category: "analytical",
    subSkill: "Data Table Synthesis",
    type: "single_select",
    difficulty: 4,
    recommendedSeconds: 50,
    prompt:
      "Policy requires every microservice to maintain an Error Rate ≤ 1.0% AND Avg Latency < 120 ms. Which service has the HIGHEST error rate AND violates the latency SLA?",
    dataTable: {
      headers: ["Service", "Requests/min", "Errors/min", "Avg Latency"],
      rows: [
        ["Auth", "10,000", "50", "95 ms"],
        ["Billing", "2,000", "30", "140 ms"],
        ["Search", "5,000", "60", "150 ms"],
        ["Notify", "4,000", "40", "110 ms"],
      ],
    },
    options: [
      { id: "A", text: "Auth", isCorrect: false },
      { id: "B", text: "Billing", isCorrect: true },
      { id: "C", text: "Search", isCorrect: false },
      { id: "D", text: "Notify", isCorrect: false },
    ],
    explanation:
      "Error rates: Auth = 0.5%, Billing = 30/2000 = 1.5%, Search = 60/5000 = 1.2%, Notify = 1.0%. Search has more raw errors, but Billing has the highest error rate (1.5%) and exceeds 120 ms.",
  },
  {
    category: "analytical",
    subSkill: "Set Overlap",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 40,
    prompt:
      "Out of 100 surveyed developers, 65 use JavaScript, 45 use Python, and 15 use neither language. How many developers use BOTH JavaScript and Python?",
    options: [
      { id: "A", text: "15", isCorrect: false },
      { id: "B", text: "20", isCorrect: false },
      { id: "C", text: "25", isCorrect: true },
      { id: "D", text: "30", isCorrect: false },
    ],
    explanation:
      "Developers using at least one = 100 − 15 = 85. By inclusion-exclusion: Both = 65 + 45 − 85 = 25.",
  },

  // ======================== PROBLEM SOLVING ========================
  {
    category: "problem_solving",
    subSkill: "Time-Zone Scheduling",
    type: "single_select",
    difficulty: 4,
    recommendedSeconds: 55,
    prompt:
      "Three engineers need a 60-minute call:\n• Lagos (WAT = UTC+1): free 09:00–16:00 WAT\n• Dubai (GST = UTC+4): free 12:00–19:00 GST\n• Toronto (EST = UTC-5): free 08:30–14:00 EST\nWhat is the EARLIEST start time in Lagos (WAT) for the 60-minute call?",
    options: [
      { id: "A", text: "13:30 WAT", isCorrect: false },
      { id: "B", text: "14:00 WAT", isCorrect: false },
      { id: "C", text: "14:30 WAT", isCorrect: true },
      { id: "D", text: "15:00 WAT", isCorrect: false },
    ],
    explanation:
      "Convert to UTC: Lagos 08:00–15:00, Dubai 08:00–15:00, Toronto 13:30–19:00. Shared window = 13:30–15:00 UTC, which is 14:30–16:00 WAT. Earliest start is 14:30 WAT.",
  },
  {
    category: "problem_solving",
    subSkill: "Cost Optimization",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 45,
    prompt:
      "An infrastructure team needs at least 120 GB of RAM. Server Type X gives 16 GB RAM at $80/month. Server Type Y gives 24 GB RAM at $108/month. What is the MINIMUM monthly cost to reach at least 120 GB?",
    options: [
      { id: "A", text: "$520", isCorrect: false },
      { id: "B", text: "$540", isCorrect: true },
      { id: "C", text: "$564", isCorrect: false },
      { id: "D", text: "$640", isCorrect: false },
    ],
    explanation:
      "Cost per GB: Type X = $5.00/GB, Type Y = $4.50/GB. Five Type Y servers deliver exactly 120 GB for 5 × $108 = $540.",
  },

  // ======================== COMPUTATIONAL THINKING ========================
  {
    category: "computational_thinking",
    subSkill: "Algorithm Tracing",
    type: "single_select",
    difficulty: 4,
    recommendedSeconds: 45,
    prompt: "Trace the pseudocode below. What value does calc(5) return?",
    codeSnippet: `function calc(n):
    res = 0
    for i from 1 to n:
        if i % 2 == 0:
            res = res + (i * 2)
        else:
            res = res + 1
    return res`,
    options: [
      { id: "A", text: "11", isCorrect: false },
      { id: "B", text: "14", isCorrect: false },
      { id: "C", text: "15", isCorrect: true },
      { id: "D", text: "19", isCorrect: false },
    ],
    explanation:
      "i=1: +1 (1); i=2: +4 (5); i=3: +1 (6); i=4: +8 (14); i=5: +1 (15). Final returned value is 15.",
  },
  {
    category: "computational_thinking",
    subSkill: "Abstraction",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 35,
    prompt:
      "You are designing a ride-hailing Trip model to match riders with nearby drivers and calculate fares. Which attribute set demonstrates the BEST level of abstraction?",
    options: [
      {
        id: "A",
        text: "tripId, driverTireBrand, vehiclePaintHex, driverFavoriteSong",
        isCorrect: false,
      },
      {
        id: "B",
        text: "tripId, riderId, driverId, pickupCoords, dropoffCoords, fareEstimate, status",
        isCorrect: true,
      },
      {
        id: "C",
        text: "cpuCacheAddress, tcpSocketId, voltageMillivolts",
        isCorrect: false,
      },
      {
        id: "D",
        text: "riderHeightCm, passengerShoeSize, weatherHumidity",
        isCorrect: false,
      },
    ],
    explanation:
      "Abstraction retains essential domain properties (IDs, coordinates, fare, status) while hiding irrelevant physical or low-level hardware details.",
  },

  // ======================== COMMUNICATION ========================
  {
    category: "communication",
    subSkill: "Business Contexts",
    type: "multi_select",
    difficulty: 3,
    recommendedSeconds: 45,
    prompt:
      "A staging database migration failed and will delay QA testing by 3 hours. Which actions demonstrate strong professional communication? (Select ALL that apply)",
    options: [
      {
        id: "A",
        text: "Post a concise BLUF update in the team channel stating the impact, root mitigation, and new ETA.",
        isCorrect: true,
      },
      {
        id: "B",
        text: "Wait quietly for 3 hours hoping nobody notices until QA asks.",
        isCorrect: false,
      },
      {
        id: "C",
        text: "Tag the QA lead directly so they can reprioritize other test suites in the meantime.",
        isCorrect: true,
      },
      {
        id: "D",
        text: "Send a 400-line raw PostgreSQL error dump to the non-technical Marketing channel.",
        isCorrect: false,
      },
    ],
    explanation:
      "Proactive, impact-focused updates (A) and coordinating directly with impacted teammates (C) keep teams unblocked.",
  },
  {
    category: "communication",
    subSkill: "Effective Listening",
    type: "audio_once",
    difficulty: 4,
    recommendedSeconds: 50,
    prompt:
      "Listen carefully to the voice briefing (plays ONCE), then identify what you must prepare before tomorrow's stand-up.",
    audioScript:
      "Hey team, quick update for tomorrow's 9 AM sprint review. We're pushing the dark mode toggle to next week, so do NOT demo that. Instead, please verify the mobile checkout latency numbers, and Noyeosa, bring the two MongoDB indexing benchmarks—not the CSS slides, Tunde already covered styling. Thanks!",
    options: [
      {
        id: "A",
        text: "The dark mode toggle demo and CSS slides",
        isCorrect: false,
      },
      {
        id: "B",
        text: "Mobile checkout latency numbers and two MongoDB indexing benchmarks",
        isCorrect: true,
      },
      {
        id: "C",
        text: "Only the CSS slides and dark mode toggle",
        isCorrect: false,
      },
      {
        id: "D",
        text: "A full rewrite of Tunde's styling deck",
        isCorrect: false,
      },
    ],
    explanation:
      "The speaker explicitly cut dark mode and CSS slides, requesting mobile checkout latency numbers and the two MongoDB indexing benchmarks.",
  },

  // ======================== CRITICAL THINKING ========================
  {
    category: "critical_thinking",
    subSkill: "Assumptions & Fallacies",
    type: "single_select",
    difficulty: 4,
    recommendedSeconds: 45,
    prompt:
      "Statement: 'Our Android crash rate dropped by 40% the exact week we shipped Dark Mode. Therefore, Dark Mode made the app more stable.'\nWhat is the primary logical flaw in this argument?",
    options: [
      {
        id: "A",
        text: "Ad Hominem — attacking the Android team",
        isCorrect: false,
      },
      {
        id: "B",
        text: "False Cause — assuming correlation in timing proves causation while ignoring other fixes in that release",
        isCorrect: true,
      },
      {
        id: "C",
        text: "Circular Reasoning — repeating the conclusion as a premise",
        isCorrect: false,
      },
      {
        id: "D",
        text: "Appeal to Authority — trusting an unverified expert",
        isCorrect: false,
      },
    ],
    explanation:
      "Two events occurring in the same week (shipping Dark Mode and lower crash rates) does not prove one caused the other—other bug fixes or SDK updates may have been responsible.",
  },
  {
    category: "critical_thinking",
    subSkill: "Making Inferences",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 45,
    prompt:
      "Passage: 'In a survey of 250 remote engineers at three Nigerian fintechs, 72% preferred asynchronous written stand-ups over live video calls.'\nProposed Inference: 'More than 70% of software engineers worldwide prefer asynchronous stand-ups.'\nEvaluate this inference:",
    options: [
      { id: "A", text: "Definitely True", isCorrect: false },
      { id: "B", text: "Probably True", isCorrect: false },
      {
        id: "C",
        text: "Insufficient Data — the sample only covers 250 engineers at three Nigerian fintechs",
        isCorrect: true,
      },
      { id: "D", text: "Definitely False", isCorrect: false },
    ],
    explanation:
      "You cannot extrapolate a localized sample of 250 engineers across three fintech companies to the entire global engineering population.",
  },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Question.deleteMany({});
    const inserted = await Question.insertMany(questions);
    console.log(`Seeded ${inserted.length} questions into Vett database!`);
    process.exit(0);
  } catch (err) {
    console.error("Seeding error:", err);
    process.exit(1);
  }
}

seed();
