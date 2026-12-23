import dotenv from "dotenv";
import mongoose from "mongoose";
import Question from "../models/Question.js";

dotenv.config();

const questions = [
  // =========================================================================
  // 1. LOGIC (8 Questions)
  // =========================================================================
  {
    category: "logic",
    subSkill: "Truth & Deduction",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 45,
    prompt:
      "Exactly ONE of three servers (Alpha, Beta, Gamma) is down, and exactly ONE server's log is lying:\n• Alpha logs: 'Beta is down.'\n• Beta logs: 'I am healthy.'\n• Gamma logs: 'Alpha is telling the truth.'\nWhich server is down?",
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
      "Four engineers (K, L, M, N) sit in seats 1, 2, 3, and 4 from left to right:\n• K sits at an end (Seat 1 or Seat 4).\n• L sits immediately to the left of M.\n• N does NOT sit next to K.\nWhich statement MUST be true?",
    options: [
      { id: "A", text: "K sits in Seat 1", isCorrect: false },
      { id: "B", text: "N sits in Seat 4", isCorrect: false },
      { id: "C", text: "M sits in Seat 3", isCorrect: true },
      { id: "D", text: "L sits in Seat 1", isCorrect: false },
    ],
    explanation:
      "Only two valid arrangements exist: (K, L, M, N) and (N, L, M, K). In both layouts, L sits in Seat 2 and M is always in Seat 3.",
  },
  {
    category: "logic",
    subSkill: "Multi-Constraint Grid",
    type: "single_select",
    difficulty: 4,
    recommendedSeconds: 50,
    prompt:
      "Four boxes (Red, Blue, Green, Yellow) each hold one item: Gold, Silver, Bronze, or Coal.\n• Gold is not in Red or Blue.\n• Silver is in either Red or Green.\n• Bronze is in Blue.\n• Coal is not in Yellow.\n• Red does not contain Coal.\nWhich box contains Gold?",
    options: [
      { id: "A", text: "Red", isCorrect: false },
      { id: "B", text: "Blue", isCorrect: false },
      { id: "C", text: "Green", isCorrect: false },
      { id: "D", text: "Yellow", isCorrect: true },
    ],
    explanation:
      "Blue holds Bronze. If Gold were in Green, Silver would go in Red, forcing Coal into Yellow (breaking rule 4). Thus Gold is in Yellow, Silver in Red, and Coal in Green.",
  },
  {
    category: "logic",
    subSkill: "Numeric Pattern Logic",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 30,
    prompt: "What number replaces the question mark?\n2, 5, 11, 23, 47, ?",
    options: [
      { id: "A", text: "71", isCorrect: false },
      { id: "B", text: "93", isCorrect: false },
      { id: "C", text: "95", isCorrect: true },
      { id: "D", text: "97", isCorrect: false },
    ],
    explanation:
      "Each term doubles the previous term and adds 1: (47 × 2) + 1 = 95.",
  },
  {
    category: "logic",
    subSkill: "Conditional Chains",
    type: "single_select",
    difficulty: 4,
    recommendedSeconds: 40,
    prompt:
      "Given:\n1) If the cache clears, API latency drops.\n2) If API latency drops, checkout conversion rises.\n3) Checkout conversion did NOT rise today.\nWhich statement MUST be true?",
    options: [
      {
        id: "A",
        text: "The cache cleared, but another bug intervened.",
        isCorrect: false,
      },
      { id: "B", text: "API latency dropped today.", isCorrect: false },
      { id: "C", text: "The cache did NOT clear today.", isCorrect: true },
      {
        id: "D",
        text: "Checkout conversion will rise tomorrow.",
        isCorrect: false,
      },
    ],
    explanation:
      "By contrapositive chaining: Conversion didn't rise → Latency didn't drop → Cache did NOT clear.",
  },
  {
    category: "logic",
    subSkill: "Knights & Knaves",
    type: "single_select",
    difficulty: 5,
    recommendedSeconds: 60,
    prompt:
      "Exactly ONE of four suspects (P, Q, R, S) stole a test device, and ONLY ONE suspect is telling the truth:\n• P: 'Q did it.'\n• Q: 'S did it.'\n• R: 'I didn't do it.'\n• S: 'Q is lying.'\nWho stole the device?",
    options: [
      { id: "A", text: "P", isCorrect: false },
      { id: "B", text: "Q", isCorrect: false },
      { id: "C", text: "R", isCorrect: true },
      { id: "D", text: "S", isCorrect: false },
    ],
    explanation:
      "If R stole it, P lies, Q lies, R lies ('I didn't do it'), and S tells the truth ('Q is lying')—giving exactly 1 truth-teller. Every other suspect produces 2 or 3 truth-tellers.",
  },
  {
    category: "logic",
    subSkill: "Relative Ranking",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 35,
    prompt:
      "Five tasks (A, B, C, D, E) have distinct durations:\n• A takes longer than B, but shorter than C.\n• D takes longer than C.\n• E takes shorter than B.\nWhich task is the 3rd longest?",
    options: [
      { id: "A", text: "A", isCorrect: true },
      { id: "B", text: "B", isCorrect: false },
      { id: "C", text: "C", isCorrect: false },
      { id: "D", text: "E", isCorrect: false },
    ],
    explanation:
      "From shortest to longest: E < B < A < C < D. Task A sits right in the middle (3rd).",
  },
  {
    category: "logic",
    subSkill: "Set & Quantifier Logic",
    type: "single_select",
    difficulty: 5,
    recommendedSeconds: 45,
    prompt:
      "Assume these statements are strictly true:\n• No X are Y.\n• All Z are X.\n• Some W are Z.\nWhich conclusion is DEFINITELY FALSE?",
    options: [
      { id: "A", text: "Some W are X.", isCorrect: false },
      { id: "B", text: "No Z are Y.", isCorrect: false },
      { id: "C", text: "Some Z are Y.", isCorrect: true },
      { id: "D", text: "Some W are not Y.", isCorrect: false },
    ],
    explanation:
      "Because every Z belongs to X and no X belongs to Y, Z and Y cannot overlap at all. Thus 'Some Z are Y' is impossible.",
  },

  // =========================================================================
  // 2. QUANTITATIVE REASONING (8 Questions)
  // =========================================================================
  {
    category: "quantitative",
    subSkill: "Percentages & Margins",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 35,
    prompt:
      "A SaaS platform raises its monthly fee by 25% in Q1, then offers a 20% discount off the new price in Q2. How does the Q2 price compare to the original price?",
    options: [
      { id: "A", text: "5% higher", isCorrect: false },
      { id: "B", text: "5% lower", isCorrect: false },
      { id: "C", text: "Exactly the same (0% change)", isCorrect: true },
      { id: "D", text: "2% lower", isCorrect: false },
    ],
    explanation:
      "1.00 × 1.25 = 1.25. Applying a 20% discount gives 1.25 × 0.80 = 1.00 (0% net change).",
  },
  {
    category: "quantitative",
    subSkill: "Work & Rates",
    type: "single_select",
    difficulty: 4,
    recommendedSeconds: 50,
    prompt:
      "ETL Pipeline A can sync a full backup in 6 hours. Pipeline B can sync it in 4 hours. Both start together, but Pipeline A crashes after 1 hour. How much ADDITIONAL time does Pipeline B need to finish alone?",
    options: [
      { id: "A", text: "1 hour 45 minutes", isCorrect: false },
      { id: "B", text: "2 hours 20 minutes", isCorrect: true },
      { id: "C", text: "2 hours 30 minutes", isCorrect: false },
      { id: "D", text: "3 hours 00 minutes", isCorrect: false },
    ],
    explanation:
      "In 1 hour together they complete 1/6 + 1/4 = 5/12, leaving 7/12. At B's rate of 1/4 per hour: (7/12) ÷ (1/4) = 7/3 hours = 2 hours 20 minutes.",
  },
  {
    category: "quantitative",
    subSkill: "Ratios & Mixtures",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 45,
    prompt:
      "A 36-liter server cooling tank holds water and coolant in a 4:5 ratio. How many liters of WATER must be added to change the ratio of water to coolant to 5:4?",
    options: [
      { id: "A", text: "6 liters", isCorrect: false },
      { id: "B", text: "8 liters", isCorrect: false },
      { id: "C", text: "9 liters", isCorrect: true },
      { id: "D", text: "12 liters", isCorrect: false },
    ],
    explanation:
      "Initially 36L split 4:5 = 16L water and 20L coolant. For water:20 = 5:4, water must equal 25L. Add 25 − 16 = 9 liters.",
  },
  {
    category: "quantitative",
    subSkill: "Relative Speed",
    type: "single_select",
    difficulty: 4,
    recommendedSeconds: 50,
    prompt:
      "Two trains start 330 km apart and travel toward each other. Train A leaves at 60 km/h. Train B leaves 30 minutes later at 90 km/h. How far from Train A's starting point do they meet?",
    options: [
      { id: "A", text: "120 km", isCorrect: false },
      { id: "B", text: "150 km", isCorrect: true },
      { id: "C", text: "165 km", isCorrect: false },
      { id: "D", text: "180 km", isCorrect: false },
    ],
    explanation:
      "In the first 0.5 hr, Train A travels 30 km, leaving 300 km. Combined speed = 60 + 90 = 150 km/h, so they meet 2 hours after B starts. Train A's total distance = 30 + (60 × 2) = 150 km.",
  },
  {
    category: "quantitative",
    subSkill: "Profit & Discount Pricing",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 45,
    prompt:
      "A hardware vendor buys tablets at ₦120,000 each and wants a 25% profit on cost AFTER granting customers a 20% discount off the tag price. What tag price must the vendor set?",
    options: [
      { id: "A", text: "₦168,000", isCorrect: false },
      { id: "B", text: "₦175,000", isCorrect: false },
      { id: "C", text: "₦180,000", isCorrect: false },
      { id: "D", text: "₦187,500", isCorrect: true },
    ],
    explanation:
      "Target selling price = 120,000 × 1.25 = ₦150,000. Since 80% of Tag = 150,000, Tag = 150,000 ÷ 0.80 = ₦187,500.",
  },
  {
    category: "quantitative",
    subSkill: "Probability",
    type: "single_select",
    difficulty: 4,
    recommendedSeconds: 45,
    prompt:
      "A 2-digit security PIN uses two DISTINCT digits chosen randomly from {1, 2, 3, 4, 5}. What is the probability that BOTH digits are even?",
    options: [
      { id: "A", text: "10%", isCorrect: true },
      { id: "B", text: "16%", isCorrect: false },
      { id: "C", text: "20%", isCorrect: false },
      { id: "D", text: "25%", isCorrect: false },
    ],
    explanation:
      "Total distinct 2-digit PINs = 5 × 4 = 20. Even digits are {2, 4}, giving 2 × 1 = 2 valid PINs. 2 / 20 = 1/10 = 10%.",
  },
  {
    category: "quantitative",
    subSkill: "Weighted Averages",
    type: "single_select",
    difficulty: 5,
    recommendedSeconds: 45,
    prompt:
      "The average latency of 12 API calls is 80 ms. After 3 slow outlier calls are excluded, the average of the remaining 9 calls drops to 65 ms. What was the average latency of the 3 excluded calls?",
    options: [
      { id: "A", text: "110 ms", isCorrect: false },
      { id: "B", text: "120 ms", isCorrect: false },
      { id: "C", text: "125 ms", isCorrect: true },
      { id: "D", text: "135 ms", isCorrect: false },
    ],
    explanation:
      "Sum of 12 calls = 12 × 80 = 960 ms. Sum of 9 calls = 9 × 65 = 585 ms. Excluded sum = 960 − 585 = 375 ms. Average = 375 ÷ 3 = 125 ms.",
  },
  {
    category: "quantitative",
    subSkill: "Compound Growth",
    type: "single_select",
    difficulty: 4,
    recommendedSeconds: 40,
    prompt:
      "A startup's cloud storage footprint grew by 20% in Year 1 and by 50% in Year 2, reaching 540 TB at the end of Year 2. What was the initial storage before Year 1?",
    options: [
      { id: "A", text: "270 TB", isCorrect: false },
      { id: "B", text: "300 TB", isCorrect: true },
      { id: "C", text: "318 TB", isCorrect: false },
      { id: "D", text: "360 TB", isCorrect: false },
    ],
    explanation:
      "Combined multiplier = 1.20 × 1.50 = 1.80. Initial = 540 ÷ 1.80 = 300 TB.",
  },

  // =========================================================================
  // 3. VERBAL REASONING (8 Questions)
  // =========================================================================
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
      "The text balances stability benefits against the disproportionate cost of maintaining more than two concurrent legacy versions.",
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
      "'Although' sets up a contrast between smaller payloads and steep CPU drain on constrained devices, making the protocol impractical.",
  },
  {
    category: "verbal",
    subSkill: "Verbal Analogies",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 30,
    prompt: "PROTOCOL is to NETWORK as GRAMMAR is to:",
    options: [
      { id: "A", text: "DICTIONARY", isCorrect: false },
      { id: "B", text: "LANGUAGE", isCorrect: true },
      { id: "C", text: "PUNCTUATION", isCorrect: false },
      { id: "D", text: "NOVEL", isCorrect: false },
    ],
    explanation:
      "A protocol defines the formal rules governing communication across a network, just as grammar defines the rules governing a language.",
  },
  {
    category: "verbal",
    subSkill: "Logical Connectors",
    type: "single_select",
    difficulty: 4,
    recommendedSeconds: 40,
    prompt:
      "Choose the pair that best completes the sentence:\n'Far from _______ the release timeline, the automated CI pipeline actually _______ deployment bottlenecks by catching regressions early.'",
    options: [
      { id: "A", text: "accelerating ... worsened", isCorrect: false },
      { id: "B", text: "delaying ... alleviated", isCorrect: true },
      { id: "C", text: "hindering ... multiplied", isCorrect: false },
      { id: "D", text: "streamlining ... ignored", isCorrect: false },
    ],
    explanation:
      "'Far from delaying' sets up the positive outcome that early regression checks 'alleviated' bottlenecks.",
  },
  {
    category: "verbal",
    subSkill: "Main Idea & Nuance",
    type: "single_select",
    difficulty: 4,
    recommendedSeconds: 45,
    prompt:
      "Passage: 'Proponents argue that open-source code is inherently secure because many eyes inspect it. Yet without funded maintainers actively auditing incoming pull requests, public visibility alone merely creates a false sense of security.'\nWhat is the author's primary claim?",
    options: [
      {
        id: "A",
        text: "Open-source software is always less secure than closed-source software.",
        isCorrect: false,
      },
      {
        id: "B",
        text: "Code visibility improves security only when backed by active, dedicated review.",
        isCorrect: true,
      },
      {
        id: "C",
        text: "Pull requests should be banned in open-source repositories.",
        isCorrect: false,
      },
      {
        id: "D",
        text: "Popularity automatically guarantees fewer vulnerabilities.",
        isCorrect: false,
      },
    ],
    explanation:
      "The author qualifies 'many eyes' by emphasizing that visibility without active auditing creates false confidence.",
  },
  {
    category: "verbal",
    subSkill: "Word Precision",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 30,
    prompt:
      "In the sentence 'The engineer's LACONIC incident summary left non-technical stakeholders asking for context,' the word LACONIC most nearly means:",
    options: [
      { id: "A", text: "Overly emotional", isCorrect: false },
      { id: "B", text: "Extremely brief and terse", isCorrect: true },
      { id: "C", text: "Filled with grammatical errors", isCorrect: false },
      { id: "D", text: "Excessively wordy", isCorrect: false },
    ],
    explanation:
      "Laconic means using very few words—often to the point of seeming blunt or lacking detail.",
  },
  {
    category: "verbal",
    subSkill: "Contrast Completion",
    type: "single_select",
    difficulty: 5,
    recommendedSeconds: 45,
    prompt:
      "Complete the sentence:\n'While the legacy monolith was notoriously _______ to minor schema changes, the decoupled microservices proved remarkably _______ under peak holiday traffic.'",
    options: [
      { id: "A", text: "impervious ... fragile", isCorrect: false },
      { id: "B", text: "vulnerable ... resilient", isCorrect: true },
      { id: "C", text: "indifferent ... sluggish", isCorrect: false },
      { id: "D", text: "hostile ... brittle", isCorrect: false },
    ],
    explanation:
      "'While' contrasts the weakness of the monolith ('vulnerable') with the durability of the microservices ('resilient').",
  },
  {
    category: "verbal",
    subSkill: "Concise Editing",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 35,
    prompt:
      "Which sentence expresses the idea most clearly and concisely without redundancy?",
    options: [
      {
        id: "A",
        text: "Due to the fact that users experienced crashes, it was necessary for us to patch the bug.",
        isCorrect: false,
      },
      {
        id: "B",
        text: "Because users experienced crashes, we patched the bug.",
        isCorrect: true,
      },
      {
        id: "C",
        text: "On account of crashes being experienced by users, a bug patch was performed by us.",
        isCorrect: false,
      },
      {
        id: "D",
        text: "In light of the situation where crashes happened, we proceeded to patch the bug.",
        isCorrect: false,
      },
    ],
    explanation:
      "Option B uses active voice and eliminates bloated filler phrases ('due to the fact that', 'it was necessary').",
  },

  // =========================================================================
  // 4. ANALYTICAL THINKING (8 Questions)
  // =========================================================================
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
  {
    category: "analytical",
    subSkill: "Funnel Conversion",
    type: "single_select",
    difficulty: 4,
    recommendedSeconds: 50,
    prompt:
      "Based on the checkout funnel below, which city achieved the HIGHEST Checkout-to-Paid conversion rate?",
    dataTable: {
      headers: ["City", "App Visits", "Checkouts Started", "Paid Orders"],
      rows: [
        ["Lagos", "4,000", "400", "260"],
        ["Abuja", "1,800", "250", "175"],
        ["Nairobi", "3,000", "300", "180"],
        ["Accra", "2,200", "200", "130"],
      ],
    },
    options: [
      { id: "A", text: "Lagos", isCorrect: false },
      { id: "B", text: "Abuja", isCorrect: true },
      { id: "C", text: "Nairobi", isCorrect: false },
      { id: "D", text: "Accra", isCorrect: false },
    ],
    explanation:
      "Checkout-to-Paid rates: Lagos 260/400 = 65%, Abuja 175/250 = 70%, Nairobi 180/300 = 60%, Accra 130/200 = 65%. Abuja leads at 70%.",
  },
  {
    category: "analytical",
    subSkill: "Relative vs Absolute Growth",
    type: "single_select",
    difficulty: 4,
    recommendedSeconds: 45,
    prompt:
      "Which product achieved the highest PERCENTAGE revenue growth from Q1 to Q2?",
    dataTable: {
      headers: ["Product", "Q1 Revenue", "Q2 Revenue"],
      rows: [
        ["PayLink", "$100,000", "$140,000"],
        ["SaveBox", "$40,000", "$64,000"],
        ["CardPro", "$200,000", "$250,000"],
        ["VaultX", "$80,000", "$112,000"],
      ],
    },
    options: [
      { id: "A", text: "PayLink", isCorrect: false },
      { id: "B", text: "SaveBox", isCorrect: true },
      { id: "C", text: "CardPro", isCorrect: false },
      { id: "D", text: "VaultX", isCorrect: false },
    ],
    explanation:
      "CardPro had the highest dollar gain (+$50k), but percentage growth is: PayLink +40%, SaveBox +24k/40k = +60%, CardPro +25%, VaultX +40%.",
  },
  {
    category: "analytical",
    subSkill: "Rates vs Volume",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 35,
    prompt:
      "Ad Campaign A achieved a 4% click-through rate across 50,000 impressions. Ad Campaign B achieved an 8% click-through rate across 10,000 impressions. Which campaign generated more total clicks, and by how many?",
    options: [
      { id: "A", text: "Campaign B by 1,200 clicks", isCorrect: false },
      { id: "B", text: "Campaign A by 1,200 clicks", isCorrect: true },
      { id: "C", text: "Campaign B by 400 clicks", isCorrect: false },
      { id: "D", text: "Both generated equal clicks", isCorrect: false },
    ],
    explanation:
      "Campaign A = 0.04 × 50,000 = 2,000 clicks. Campaign B = 0.08 × 10,000 = 800 clicks. A beats B by 1,200 clicks.",
  },
  {
    category: "analytical",
    subSkill: "3-Set Inclusion-Exclusion",
    type: "single_select",
    difficulty: 5,
    recommendedSeconds: 55,
    prompt:
      "In a cohort of 60 engineers:\n• 30 know React, 28 know Node, 20 know Mobile.\n• 10 know React & Node, 8 know Node & Mobile, 6 know React & Mobile.\n• 3 know ALL three.\nHow many engineers know NONE of the three?",
    options: [
      { id: "A", text: "2", isCorrect: false },
      { id: "B", text: "3", isCorrect: true },
      { id: "C", text: "5", isCorrect: false },
      { id: "D", text: "7", isCorrect: false },
    ],
    explanation:
      "Union = 30 + 28 + 20 − 10 − 8 − 6 + 3 = 57. Engineers knowing none = 60 − 57 = 3.",
  },
  {
    category: "analytical",
    subSkill: "Anomaly Detection",
    type: "single_select",
    difficulty: 4,
    recommendedSeconds: 40,
    prompt:
      "Inspect the monthly infrastructure metrics below. In which month did the unit cost per active user suddenly DOUBLE compared to the prior baseline?",
    dataTable: {
      headers: ["Month", "Active Users", "Cloud Bill"],
      rows: [
        ["January", "1,000", "$200"],
        ["February", "2,000", "$400"],
        ["March", "3,000", "$600"],
        ["April", "3,500", "$1,400"],
      ],
    },
    options: [
      { id: "A", text: "January", isCorrect: false },
      { id: "B", text: "February", isCorrect: false },
      { id: "C", text: "March", isCorrect: false },
      { id: "D", text: "April", isCorrect: true },
    ],
    explanation:
      "Jan–Mar stayed steady at $0.20 per active user. In April, $1,400 / 3,500 = $0.40 per user—an unexpected 2x spike.",
  },
  {
    category: "analytical",
    subSkill: "Weighted Scoring",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 45,
    prompt:
      "Applicants are scored using 40% Speed + 60% Accuracy:\n• Kemi: Speed 80, Accuracy 90\n• Bola: Speed 90, Accuracy 80\n• Tayo: Speed 85, Accuracy 85\nWho ranks 1st overall?",
    options: [
      { id: "A", text: "Kemi", isCorrect: true },
      { id: "B", text: "Bola", isCorrect: false },
      { id: "C", text: "Tayo", isCorrect: false },
      { id: "D", text: "Kemi and Tayo tie", isCorrect: false },
    ],
    explanation:
      "Kemi = 0.4(80)+0.6(90) = 32+54 = 86. Tayo = 34+51 = 85. Bola = 36+48 = 84. Kemi ranks 1st.",
  },

  // =========================================================================
  // 5. PROBLEM SOLVING (8 Questions)
  // =========================================================================
  {
    category: "problem_solving",
    subSkill: "Time-Zone Scheduling",
    type: "single_select",
    difficulty: 4,
    recommendedSeconds: 55,
    prompt:
      "Three engineers need a 60-minute call:\n• Lagos (WAT = UTC+1): free 09:00–16:00 WAT\n• Dubai (GST = UTC+4): free 12:00–19:00 GST\n• Toronto (EST = UTC-5): free 08:30–14:00 EST\nWhat is the EARLIEST start time in Lagos (WAT) for the call?",
    options: [
      { id: "A", text: "13:30 WAT", isCorrect: false },
      { id: "B", text: "14:00 WAT", isCorrect: false },
      { id: "C", text: "14:30 WAT", isCorrect: true },
      { id: "D", text: "15:00 WAT", isCorrect: false },
    ],
    explanation:
      "Convert to UTC: Lagos 08:00–15:00, Dubai 08:00–15:00, Toronto 13:30–19:00. Shared overlap = 13:30–15:00 UTC = 14:30–16:00 WAT.",
  },
  {
    category: "problem_solving",
    subSkill: "Cost Optimization",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 45,
    prompt:
      "An engineering team needs at least 120 GB of RAM. Server Type X offers 16 GB RAM at $80/month. Server Type Y offers 24 GB RAM at $108/month. What is the MINIMUM monthly cost to reach at least 120 GB?",
    options: [
      { id: "A", text: "$520", isCorrect: false },
      { id: "B", text: "$540", isCorrect: true },
      { id: "C", text: "$564", isCorrect: false },
      { id: "D", text: "$640", isCorrect: false },
    ],
    explanation:
      "Type X costs $5.00/GB while Type Y costs $4.50/GB. Five Type Y servers deliver 120 GB exactly for 5 × $108 = $540.",
  },
  {
    category: "problem_solving",
    subSkill: "Critical Path Dependencies",
    type: "single_select",
    difficulty: 4,
    recommendedSeconds: 50,
    prompt:
      "A mobile release has 5 dependent tasks:\n• A: Design UI (2 days) — no dependency\n• B: Build API (6 days) — no dependency\n• C: Build Screens (3 days) — depends on A\n• D: Integrate App & API (2 days) — depends on B and C\n• E: Final QA (1 day) — depends on D\nWhat is the MINIMUM total days to finish Task E?",
    options: [
      { id: "A", text: "8 days", isCorrect: false },
      { id: "B", text: "9 days", isCorrect: true },
      { id: "C", text: "11 days", isCorrect: false },
      { id: "D", text: "14 days", isCorrect: false },
    ],
    explanation:
      "A+C finish in 5 days, while B takes 6 days. Because D waits for both, D starts after Day 6: 6 + D(2) + E(1) = 9 days.",
  },
  {
    category: "problem_solving",
    subSkill: "Shift Adjustments",
    type: "single_select",
    difficulty: 4,
    recommendedSeconds: 55,
    prompt:
      "Five devs (P, Q, R, S, T) each cover one support shift Monday–Friday:\n• P cannot work Monday or Tuesday.\n• Q must work the day immediately before R.\n• S works on Wednesday.\n• T cannot work Friday.\nWho MUST work on Friday?",
    options: [
      { id: "A", text: "P", isCorrect: true },
      { id: "B", text: "Q", isCorrect: false },
      { id: "C", text: "R", isCorrect: false },
      { id: "D", text: "T", isCorrect: false },
    ],
    explanation:
      "Wed = S. Q-R cannot take Thu-Fri because that would force P onto Mon or Tue. So Q=Mon, R=Tue. Since T cannot work Fri, T=Thu and P=Fri.",
  },
  {
    category: "problem_solving",
    subSkill: "Priority Matrix Triage",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 45,
    prompt:
      "Triage rules (in strict order):\n1) Security bugs beat Performance bugs, which beat UI bugs.\n2) Within the same type, more impacted users wins.\n3) Ties go to shorter fix time.\n• T1: UI, 8,000 users, 1 hr\n• T2: Performance, 2,000 users, 4 hrs\n• T3: Performance, 2,000 users, 1 hr\n• T4: Security, 50 users, 3 hrs\nWhich ticket is handled SECOND?",
    options: [
      { id: "A", text: "T1", isCorrect: false },
      { id: "B", text: "T2", isCorrect: false },
      { id: "C", text: "T3", isCorrect: true },
      { id: "D", text: "T4", isCorrect: false },
    ],
    explanation:
      "1st is T4 (Security). Next are Performance bugs T2 and T3 (both 2,000 users); T3 wins 2nd place due to shorter fix time (1 hr vs 4 hrs).",
  },
  {
    category: "problem_solving",
    subSkill: "Linear Ordering Rules",
    type: "single_select",
    difficulty: 4,
    recommendedSeconds: 50,
    prompt:
      "Five features (Auth, Cart, Search, Profile, Checkout) are ranked #1 (highest) to #5:\n• Checkout ranks higher than Cart; Cart ranks higher than Search.\n• Auth is #1 or #2.\n• Profile is immediately below Search.\n• Checkout is NOT #1.\nWhich feature is ranked #3?",
    options: [
      { id: "A", text: "Auth", isCorrect: false },
      { id: "B", text: "Cart", isCorrect: true },
      { id: "C", text: "Search", isCorrect: false },
      { id: "D", text: "Checkout", isCorrect: false },
    ],
    explanation:
      "Checkout > Cart > Search > Profile requires 4 ordered slots. Since Checkout isn't #1, Auth must be #1, leaving #2 Checkout, #3 Cart, #4 Search, #5 Profile.",
  },
  {
    category: "problem_solving",
    subSkill: "Capacity & Net Rates",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 40,
    prompt:
      "Server A processes 45 requests/sec and Server B processes 75 requests/sec. Together they must clear a backlog of 6,000 requests while new requests arrive at 20 requests/sec. How long until the backlog hits zero?",
    options: [
      { id: "A", text: "50 seconds", isCorrect: false },
      { id: "B", text: "60 seconds", isCorrect: true },
      { id: "C", text: "75 seconds", isCorrect: false },
      { id: "D", text: "100 seconds", isCorrect: false },
    ],
    explanation:
      "Net drain rate = (45 + 75) − 20 = 100 requests/sec. Time = 6,000 ÷ 100 = 60 seconds.",
  },
  {
    category: "problem_solving",
    subSkill: "Budget Equations",
    type: "single_select",
    difficulty: 4,
    recommendedSeconds: 45,
    prompt:
      "A company spends its entire $24,000 budget to buy exactly 20 test phones for interns. Tier-1 phones cost $1,500 each and Tier-2 phones cost $900 each. How many Tier-1 phones were bought?",
    options: [
      { id: "A", text: "8", isCorrect: false },
      { id: "B", text: "10", isCorrect: true },
      { id: "C", text: "12", isCorrect: false },
      { id: "D", text: "14", isCorrect: false },
    ],
    explanation:
      "1500x + 900(20 − x) = 24,000 → 600x + 18,000 = 24,000 → 600x = 6,000 → x = 10 Tier-1 phones.",
  },

  // =========================================================================
  // 6. COMPUTATIONAL THINKING (8 Questions)
  // =========================================================================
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
      "i=1: +1 (1); i=2: +4 (5); i=3: +1 (6); i=4: +8 (14); i=5: +1 (15). Returns 15.",
  },
  {
    category: "computational_thinking",
    subSkill: "Abstraction",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 35,
    prompt:
      "You are designing a ride-hailing Trip model to match riders with drivers and estimate fares. Which attribute set demonstrates the BEST level of abstraction?",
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
      "Abstraction keeps essential domain attributes while hiding irrelevant surface or low-level hardware details.",
  },
  {
    category: "computational_thinking",
    subSkill: "Pattern Recognition",
    type: "single_select",
    difficulty: 4,
    recommendedSeconds: 50,
    prompt:
      "A drone starts at (0, 0) facing North and repeats this 4-step pattern:\n1) Move forward 2 units\n2) Turn right 90°\n3) Move forward 1 unit\n4) Turn right 90°\nWhere is it and which way does it face after 19 steps?",
    options: [
      { id: "A", text: "(1, 2) facing East", isCorrect: true },
      { id: "B", text: "(1, 0) facing West", isCorrect: false },
      { id: "C", text: "(0, 2) facing North", isCorrect: false },
      { id: "D", text: "(0, 0) facing North", isCorrect: false },
    ],
    explanation:
      "Cycle 1 (steps 1–4) lands at (1, 2) South. Cycle 2 (steps 5–8) returns to (0, 0) North! Thus Step 16 is back at (0, 0) North. Step 17 → (0,2)N; Step 18 → (0,2)E; Step 19 → (1,2) East.",
  },
  {
    category: "computational_thinking",
    subSkill: "Loop Termination",
    type: "single_select",
    difficulty: 4,
    recommendedSeconds: 40,
    prompt: "What values are printed when this algorithm finishes?",
    codeSnippet: `x = 1
y = 10
WHILE x < y:
    x = x + 2
    y = y - 1
PRINT x, y`,
    options: [
      { id: "A", text: "5, 8", isCorrect: false },
      { id: "B", text: "7, 6", isCorrect: false },
      { id: "C", text: "7, 7", isCorrect: true },
      { id: "D", text: "9, 6", isCorrect: false },
    ],
    explanation:
      "Trace: (1,10) → (3,9) → (5,8) → (7,7). At (7,7), 7 < 7 is False, so the loop exits and prints 7, 7.",
  },
  {
    category: "computational_thinking",
    subSkill: "Array Traversal",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 40,
    prompt: "Given array A = [4, 7, 2, 9, 5], what does this algorithm print?",
    codeSnippet: `m = A[0]
c = 0
FOR each v in A:
    IF v > m:
        m = v
        c = c + 1
PRINT m, c`,
    options: [
      { id: "A", text: "9, 2", isCorrect: true },
      { id: "B", text: "9, 3", isCorrect: false },
      { id: "C", text: "9, 4", isCorrect: false },
      { id: "D", text: "7, 2", isCorrect: false },
    ],
    explanation:
      "m starts at 4. It updates only at 7 (c=1) and 9 (c=2). Final output is 9, 2.",
  },
  {
    category: "computational_thinking",
    subSkill: "Algorithmic Efficiency",
    type: "single_select",
    difficulty: 4,
    recommendedSeconds: 35,
    prompt:
      "You have an UNSORTED list of 1,000,000 customer IDs and need to check ONLY ONCE whether ID #849201 is present. Which approach performs the fewest total operations?",
    options: [
      {
        id: "A",
        text: "Sort with Merge Sort, then run Binary Search",
        isCorrect: false,
      },
      {
        id: "B",
        text: "Run a single Linear Scan from start to finish",
        isCorrect: true,
      },
      {
        id: "C",
        text: "Sort with Bubble Sort, then check the midpoint",
        isCorrect: false,
      },
      {
        id: "D",
        text: "Build a balanced Binary Search Tree first, then query it",
        isCorrect: false,
      },
    ],
    explanation:
      "Sorting or building a tree takes O(N log N) (~20M+ ops) for a single lookup, whereas a one-time Linear Scan takes at most N operations (O(N)).",
  },
  {
    category: "computational_thinking",
    subSkill: "Decomposition",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 35,
    prompt:
      "Average ride pickup times doubled across Lagos last month. Applying DECOMPOSITION, what is the best first diagnostic step?",
    options: [
      {
        id: "A",
        text: "Rewrite the mobile app from scratch in a different language",
        isCorrect: false,
      },
      {
        id: "B",
        text: "Split the pickup flow into request-matching, driver-acceptance, and driver-travel stages and measure latency in each",
        isCorrect: true,
      },
      {
        id: "C",
        text: "Change the app's primary button color to green",
        isCorrect: false,
      },
      {
        id: "D",
        text: "Offer 20% off rides without checking metrics",
        isCorrect: false,
      },
    ],
    explanation:
      "Decomposition breaks a complex system failure into independent stages so the true bottleneck can be isolated.",
  },
  {
    category: "computational_thinking",
    subSkill: "Recursion",
    type: "single_select",
    difficulty: 5,
    recommendedSeconds: 45,
    prompt: "Trace the recursive function below. What does mystery(6) return?",
    codeSnippet: `function mystery(n):
    if n <= 1:
        return 1
    return n + mystery(n - 2)`,
    options: [
      { id: "A", text: "12", isCorrect: false },
      { id: "B", text: "13", isCorrect: true },
      { id: "C", text: "15", isCorrect: false },
      { id: "D", text: "21", isCorrect: false },
    ],
    explanation:
      "mystery(6) = 6 + mystery(4) = 6 + 4 + mystery(2) = 6 + 4 + 2 + mystery(0) = 6 + 4 + 2 + 1 = 13.",
  },

  // =========================================================================
  // 7. COMMUNICATION SKILLS (8 Questions)
  // =========================================================================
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
        text: "Post a concise BLUF update in the team channel stating the impact, mitigation, and new ETA.",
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
        text: "Paste a 400-line raw SQL error dump into the non-technical Marketing channel.",
        isCorrect: false,
      },
    ],
    explanation:
      "Proactive, impact-focused updates (A) and coordinating directly with affected teammates (C) keep teams unblocked.",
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
      "Hey team, quick update for tomorrow's 9 AM sprint review. We're pushing the dark mode toggle to next week, so do NOT demo that. Instead, please verify the mobile checkout latency numbers, and bring the two MongoDB indexing benchmarks—not the CSS slides, Tunde already covered styling. Thanks!",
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
      "The speaker cut dark mode and CSS slides, requesting mobile checkout latency numbers and the two MongoDB indexing benchmarks.",
  },
  {
    category: "communication",
    subSkill: "Written Precision",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 45,
    prompt:
      "Policy Memo: 'Effective Feb 1, receipts must be submitted within 7 business days of travel. Receipts over $100 require manager pre-approval, except emergency airport taxis accompanied by a PDF ride receipt. Late submissions without a written director waiver will not be reimbursed.'\nWhich statement is TRUE?",
    options: [
      {
        id: "A",
        text: "Emergency airport taxis over $100 require zero documentation.",
        isCorrect: false,
      },
      {
        id: "B",
        text: "A $60 meal receipt submitted 10 business days late without a director waiver will not be reimbursed.",
        isCorrect: true,
      },
      {
        id: "C",
        text: "Every expense under $100 requires manager pre-approval.",
        isCorrect: false,
      },
      {
        id: "D",
        text: "Receipts can be submitted 14 days late without penalty.",
        isCorrect: false,
      },
    ],
    explanation:
      "Any submission past 7 business days without a written director waiver is ineligible for reimbursement regardless of amount.",
  },
  {
    category: "communication",
    subSkill: "Written Action Extraction",
    type: "multi_select",
    difficulty: 4,
    recommendedSeconds: 45,
    prompt:
      "Slack message from your Lead: 'Two updates before Friday's demo. First, freeze merges to main after 4 PM today so QA can test v2.4. Second, if you already tested the Android biometric bug, drop your device model in #qa-mobile (no need to re-test if you haven't). Lastly, I'll update the slide deck myself tonight.'\nWhich actions are requested from YOU? (Select ALL that apply)",
    options: [
      {
        id: "A",
        text: "Stop merging into main after 4 PM today.",
        isCorrect: true,
      },
      {
        id: "B",
        text: "Run a fresh test on the Android biometric bug immediately.",
        isCorrect: false,
      },
      {
        id: "C",
        text: "Post your device model in #qa-mobile if you already tested the bug.",
        isCorrect: true,
      },
      {
        id: "D",
        text: "Update the demo slide deck tonight.",
        isCorrect: false,
      },
    ],
    explanation:
      "The Lead explicitly says 'no need to re-test if you haven't' and 'I'll update the slide deck myself.' Only A and C are requested.",
  },
  {
    category: "communication",
    subSkill: "Effective Listening",
    type: "audio_once",
    difficulty: 3,
    recommendedSeconds: 50,
    prompt:
      "Listen to the client scheduling briefing (plays ONCE), then select the exact deliverable and final meeting time.",
    audioScript:
      "Hi! Quick update on our client demo. We moved it from Tuesday 2 PM to Wednesday 4 PM West Africa Time. Please send the clickable Figma prototype link before noon on Wednesday—NOT a static PDF, they want to click through screens live. Also, Chidi is doing the intro, so skip building PowerPoint slides.",
    options: [
      {
        id: "A",
        text: "Static PDF & PowerPoint slides; Tuesday 2 PM WAT",
        isCorrect: false,
      },
      {
        id: "B",
        text: "Clickable Figma prototype link; Wednesday 4 PM WAT",
        isCorrect: true,
      },
      {
        id: "C",
        text: "PowerPoint slides; Wednesday 12 PM WAT",
        isCorrect: false,
      },
      {
        id: "D",
        text: "Clickable Figma link & static PDF; Thursday 4 PM WAT",
        isCorrect: false,
      },
    ],
    explanation:
      "The demo moved to Wednesday 4 PM WAT, and the client specifically requested the clickable Figma prototype link before noon (no PDF or slides).",
  },
  {
    category: "communication",
    subSkill: "Active Listening & Cues",
    type: "single_select",
    difficulty: 4,
    recommendedSeconds: 40,
    prompt:
      "On a Zoom design review, a teammate crosses their arms, looks away, and gives flat one-word answers ('Sure. Whatever.') right after their UI layout is critiqued. What is the BEST next step?",
    options: [
      {
        id: "A",
        text: "Assume they fully agree and immediately assign their tasks to someone else.",
        isCorrect: false,
      },
      {
        id: "B",
        text: "Recognize signs of defensiveness and calmly invite their perspective: 'I want to make sure your thinking isn't lost—what trade-offs were you weighing here?'",
        isCorrect: true,
      },
      {
        id: "C",
        text: "Publicly call them out for having a poor attitude in front of the team.",
        isCorrect: false,
      },
      {
        id: "D",
        text: "End the meeting abruptly without addressing the design.",
        isCorrect: false,
      },
    ],
    explanation:
      "Reading non-verbal disengagement and inviting constructive dialogue restores psychological safety and uncovers valid design context.",
  },
  {
    category: "communication",
    subSkill: "Email Etiquette",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 30,
    prompt:
      "You need to email your Engineering Manager to move a feature deadline from Wednesday to Friday because a partner API sandbox is down. Which subject line is BEST?",
    options: [
      { id: "A", text: "Urgent!!", isCorrect: false },
      { id: "B", text: "Quick question", isCorrect: false },
      {
        id: "C",
        text: "Deadline Extension Request: Checkout Integration (Wed → Fri)",
        isCorrect: true,
      },
      { id: "D", text: "API sandbox is broken again :(", isCorrect: false },
    ],
    explanation:
      "Strong business subject lines clearly state the purpose, topic, and exact timeline shift at a glance.",
  },
  {
    category: "communication",
    subSkill: "Phone & Email Etiquette",
    type: "multi_select",
    difficulty: 4,
    recommendedSeconds: 40,
    prompt:
      "Which practices reflect strong professional email and video-call etiquette? (Select ALL that apply)",
    options: [
      {
        id: "A",
        text: "Use BCC when emailing external recipients who should not see each other's addresses.",
        isCorrect: true,
      },
      {
        id: "B",
        text: "Hit Reply All on a 200-person announcement thread just to say 'Thanks!'",
        isCorrect: false,
      },
      {
        id: "C",
        text: "Mute your microphone on multi-person calls whenever you are not speaking.",
        isCorrect: true,
      },
      {
        id: "D",
        text: "Write entire emails in ALL CAPS to emphasize urgency.",
        isCorrect: false,
      },
    ],
    explanation:
      "BCC protects privacy (A) and muting prevents background noise (C). Reply-All spam and ALL CAPS are etiquette mistakes.",
  },

  // =========================================================================
  // 8. CRITICAL THINKING (8 Questions)
  // =========================================================================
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
        text: "False Cause — assuming timing correlation proves causation while ignoring other release changes",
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
      "Coinciding in the same release week does not prove Dark Mode caused lower crashes; other bug fixes or SDK patches in that build may have done so.",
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
      "You cannot generalize a localized sample of 250 engineers across three companies to all software engineers globally.",
  },
  {
    category: "critical_thinking",
    subSkill: "Analyzing Syllogisms",
    type: "single_select",
    difficulty: 4,
    recommendedSeconds: 45,
    prompt:
      "Premise 1: All mobile engineers at Rise Academy know either Kotlin or Swift.\nPremise 2: No full-stack interns know Swift.\nPremise 3: Tunde is a full-stack intern who is also a mobile engineer at Rise Academy.\nWhich conclusion MUST be true?",
    options: [
      { id: "A", text: "Tunde knows both Kotlin and Swift.", isCorrect: false },
      { id: "B", text: "Tunde does not know Kotlin.", isCorrect: false },
      { id: "C", text: "Tunde knows Kotlin.", isCorrect: true },
      {
        id: "D",
        text: "All Kotlin developers are at Rise Academy.",
        isCorrect: false,
      },
    ],
    explanation:
      "As a Rise mobile engineer, Tunde knows Kotlin OR Swift. As a full-stack intern, he does NOT know Swift. Therefore he must know Kotlin.",
  },
  {
    category: "critical_thinking",
    subSkill: "Deductive Validity",
    type: "single_select",
    difficulty: 4,
    recommendedSeconds: 40,
    prompt:
      "Premise 1: Whenever a database query lacks an index, response latency spikes above 500 ms.\nPremise 2: Today, the query's latency stayed under 100 ms.\nWhich conclusion logically follows?",
    options: [
      { id: "A", text: "The query had an index today.", isCorrect: true },
      { id: "B", text: "The query lacked an index today.", isCorrect: false },
      {
        id: "C",
        text: "Adding an index guarantees latency under 100 ms.",
        isCorrect: false,
      },
      { id: "D", text: "No other queries executed today.", isCorrect: false },
    ],
    explanation:
      "Modus Tollens: (No Index → >500ms) and (Not >500ms) logically guarantees (Had Index).",
  },
  {
    category: "critical_thinking",
    subSkill: "Formal Fallacies",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 40,
    prompt:
      "Premise 1: All top-performing developers write automated tests.\nPremise 2: Maya writes automated tests.\nConclusion: Therefore, Maya is a top-performing developer.\nEvaluate the reasoning:",
    options: [
      {
        id: "A",
        text: "Valid — Maya meets the stated condition.",
        isCorrect: false,
      },
      {
        id: "B",
        text: "Invalid — other developers besides top performers can also write automated tests.",
        isCorrect: true,
      },
      {
        id: "C",
        text: "Valid — only top performers write tests.",
        isCorrect: false,
      },
      {
        id: "D",
        text: "Invalid — automated tests are only for backend code.",
        isCorrect: false,
      },
    ],
    explanation:
      "Classic 'Affirming the Consequent' fallacy. 'All A are B' does not mean 'All B are A'.",
  },
  {
    category: "critical_thinking",
    subSkill: "Recognizing Assumptions",
    type: "single_select",
    difficulty: 4,
    recommendedSeconds: 40,
    prompt:
      "Argument: 'Our mobile app crossed 50,000 downloads this month, so we can safely cancel our user retention budget.'\nWhat unstated assumption does this rely on?",
    options: [
      {
        id: "A",
        text: "Mobile apps cost more to build than web apps.",
        isCorrect: false,
      },
      {
        id: "B",
        text: "Downloading an app guarantees users will keep actively using it over time.",
        isCorrect: true,
      },
      {
        id: "C",
        text: "Competitors had fewer than 50,000 downloads.",
        isCorrect: false,
      },
      { id: "D", text: "Users dislike push notifications.", isCorrect: false },
    ],
    explanation:
      "Canceling retention efforts only makes sense if downloads automatically translate into long-term active retention.",
  },
  {
    category: "critical_thinking",
    subSkill: "Weighing Arguments",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 40,
    prompt:
      "Question: 'Should tech academies include in-person pair-programming days instead of being 100% remote?'\nWhich argument is the STRONGEST?",
    options: [
      {
        id: "A",
        text: "Yes, because my neighbor works from home and watches TV at lunch.",
        isCorrect: false,
      },
      {
        id: "B",
        text: "Yes, because internal cohort tracking showed in-person pairing reduced junior onboarding blockers by 35%.",
        isCorrect: true,
      },
      {
        id: "C",
        text: "No, because remote work became popular in 2020.",
        isCorrect: false,
      },
      {
        id: "D",
        text: "No, because office chairs are uncomfortable in blue.",
        isCorrect: false,
      },
    ],
    explanation:
      "Option B provides relevant, measurable evidence directly linked to the learning and onboarding outcome.",
  },
  {
    category: "critical_thinking",
    subSkill: "Evaluating Weak Arguments",
    type: "single_select",
    difficulty: 4,
    recommendedSeconds: 40,
    prompt:
      "Question: 'Should mobile apps force mandatory updates on startup?'\nArgument: 'Yes—either we force every user to update immediately, or our entire company will go bankrupt within a week.'\nWhy is this argument WEAK?",
    options: [
      {
        id: "A",
        text: "It relies on strict app store telemetry.",
        isCorrect: false,
      },
      {
        id: "B",
        text: "It commits a False Dilemma fallacy by pretending only two extreme outcomes exist.",
        isCorrect: true,
      },
      {
        id: "C",
        text: "It assumes users enjoy updating apps.",
        isCorrect: false,
      },
      {
        id: "D",
        text: "It focuses too heavily on UI animations.",
        isCorrect: false,
      },
    ],
    explanation:
      "A False Dilemma artificially narrows options to two extremes while ignoring middle-ground solutions like soft update prompts or phased rollouts.",
  },

  // =========================================================================
  // ADDITIONAL QUESTION BANK (6 questions per skill)
  // =========================================================================
  {
    category: "logic",
    subSkill: "Conditional Reasoning",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 35,
    prompt:
      "A deployment proceeds whenever both the security review is approved and all tests pass. The tests passed, but the deployment did not proceed. What must be true?",
    options: [
      { id: "A", text: "The security review was not approved.", isCorrect: true },
      { id: "B", text: "The tests failed.", isCorrect: false },
      { id: "C", text: "The deployment proceeded.", isCorrect: false },
      { id: "D", text: "The security review was approved.", isCorrect: false },
    ],
    explanation:
      "Both conditions together are sufficient for deployment. Since the tests passed but deployment did not proceed, the security review must not have been approved.",
  },
  {
    category: "logic",
    subSkill: "Numeric Pattern Logic",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 30,
    prompt: "What number comes next in the sequence?\n3, 8, 18, 38, 78, ?",
    options: [
      { id: "A", text: "148", isCorrect: false },
      { id: "B", text: "156", isCorrect: false },
      { id: "C", text: "158", isCorrect: true },
      { id: "D", text: "160", isCorrect: false },
    ],
    explanation:
      "Each term is doubled and 2 is added: 78 × 2 + 2 = 158.",
  },
  {
    category: "logic",
    subSkill: "Constraint Ordering",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 40,
    prompt:
      "Four reports (J, K, L, M) are reviewed one at a time. J is reviewed before L, L is reviewed before M, and K is reviewed after M. Which report is reviewed third?",
    options: [
      { id: "A", text: "J", isCorrect: false },
      { id: "B", text: "K", isCorrect: false },
      { id: "C", text: "L", isCorrect: false },
      { id: "D", text: "M", isCorrect: true },
    ],
    explanation:
      "The constraints give the only possible order J, L, M, K. M is third.",
  },
  {
    category: "logic",
    subSkill: "Set & Quantifier Logic",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 35,
    prompt:
      "All certified analysts have completed the assessment. Some interns are certified analysts. Which conclusion must follow?",
    options: [
      { id: "A", text: "All interns completed the assessment.", isCorrect: false },
      { id: "B", text: "Some interns completed the assessment.", isCorrect: true },
      { id: "C", text: "Only interns can be certified analysts.", isCorrect: false },
      { id: "D", text: "No analysts are interns.", isCorrect: false },
    ],
    explanation:
      "The interns who are certified analysts must have completed the assessment, so at least some interns completed it.",
  },
  {
    category: "logic",
    subSkill: "Deductive Reasoning",
    type: "single_select",
    difficulty: 4,
    recommendedSeconds: 40,
    prompt:
      "A rule says: if a request contains personal data, it must be encrypted. A request was not encrypted. Assuming the rule was followed, what must be true?",
    options: [
      { id: "A", text: "The request contained personal data.", isCorrect: false },
      { id: "B", text: "The request did not contain personal data.", isCorrect: true },
      { id: "C", text: "The request was encrypted.", isCorrect: false },
      { id: "D", text: "The request was deleted.", isCorrect: false },
    ],
    explanation:
      "By contraposition, if a request was not encrypted, it did not contain personal data, given that the rule was followed.",
  },
  {
    category: "logic",
    subSkill: "Relative Ranking",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 35,
    prompt:
      "Four candidates have distinct scores. N scored higher than P, P scored higher than Q, and R scored lower than Q. Who had the second-highest score?",
    options: [
      { id: "A", text: "N", isCorrect: false },
      { id: "B", text: "P", isCorrect: true },
      { id: "C", text: "Q", isCorrect: false },
      { id: "D", text: "R", isCorrect: false },
    ],
    explanation:
      "The ranking from highest to lowest is N, P, Q, R, making P second.",
  },
  {
    category: "quantitative",
    subSkill: "Percentages",
    type: "single_select",
    difficulty: 2,
    recommendedSeconds: 30,
    prompt: "A device costs $240 before tax. What is its price after a 15% discount?",
    options: [
      { id: "A", text: "$196", isCorrect: false },
      { id: "B", text: "$200", isCorrect: false },
      { id: "C", text: "$204", isCorrect: true },
      { id: "D", text: "$216", isCorrect: false },
    ],
    explanation:
      "A 15% discount is 0.15 × $240 = $36. The discounted price is $240 − $36 = $204.",
  },
  {
    category: "quantitative",
    subSkill: "Averages",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 35,
    prompt:
      "The average score of five candidates is 72. Four scores are 60, 75, 80, and 65. What is the fifth score?",
    options: [
      { id: "A", text: "75", isCorrect: false },
      { id: "B", text: "80", isCorrect: true },
      { id: "C", text: "82", isCorrect: false },
      { id: "D", text: "85", isCorrect: false },
    ],
    explanation:
      "The total score is 5 × 72 = 360. The four known scores sum to 280, so the fifth is 360 − 280 = 80.",
  },
  {
    category: "quantitative",
    subSkill: "Ratios",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 35,
    prompt:
      "A project team has designers and developers in a ratio of 3:5. If there are 40 people in total, how many are developers?",
    options: [
      { id: "A", text: "15", isCorrect: false },
      { id: "B", text: "20", isCorrect: false },
      { id: "C", text: "25", isCorrect: true },
      { id: "D", text: "30", isCorrect: false },
    ],
    explanation:
      "There are 3 + 5 = 8 equal parts. Each part is 40 ÷ 8 = 5, so developers number 5 × 5 = 25.",
  },
  {
    category: "quantitative",
    subSkill: "Work & Rates",
    type: "single_select",
    difficulty: 4,
    recommendedSeconds: 45,
    prompt:
      "Machine A completes a job in 12 hours and Machine B completes it in 18 hours. Working together at constant rates, how long will they take?",
    options: [
      { id: "A", text: "6 hours", isCorrect: false },
      { id: "B", text: "7 hours 12 minutes", isCorrect: true },
      { id: "C", text: "8 hours", isCorrect: false },
      { id: "D", text: "15 hours", isCorrect: false },
    ],
    explanation:
      "Their combined rate is 1/12 + 1/18 = 5/36 of the job per hour. The time is 36/5 = 7.2 hours, or 7 hours 12 minutes.",
  },
  {
    category: "quantitative",
    subSkill: "Probability",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 40,
    prompt:
      "A bag contains 3 blue and 2 red tokens. Two tokens are drawn without replacement. What is the probability both are blue?",
    options: [
      { id: "A", text: "1/5", isCorrect: false },
      { id: "B", text: "3/10", isCorrect: true },
      { id: "C", text: "2/5", isCorrect: false },
      { id: "D", text: "1/2", isCorrect: false },
    ],
    explanation:
      "The probability is (3/5) × (2/4) = 6/20 = 3/10.",
  },
  {
    category: "verbal",
    subSkill: "Reading Comprehension",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 45,
    prompt:
      "Passage: 'The city expanded its bus network, but ridership did not rise immediately. A later survey found that many residents had not known the new routes existed.'\nWhich conclusion is best supported?",
    options: [
      { id: "A", text: "The new routes were poorly designed.", isCorrect: false },
      { id: "B", text: "Low awareness may have contributed to the lack of an immediate ridership increase.", isCorrect: true },
      { id: "C", text: "Residents prefer driving in every circumstance.", isCorrect: false },
      { id: "D", text: "The city should cancel all bus services.", isCorrect: false },
    ],
    explanation:
      "The survey identifies lack of awareness as a plausible reason for the delayed increase; it does not establish other causes.",
  },
  {
    category: "verbal",
    subSkill: "Contextual Vocabulary",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 30,
    prompt:
      "In the sentence 'The auditor requested a succinct summary rather than the full report,' what does 'succinct' mean?",
    options: [
      { id: "A", text: "Brief and clear", isCorrect: true },
      { id: "B", text: "Highly technical", isCorrect: false },
      { id: "C", text: "Unusually critical", isCorrect: false },
      { id: "D", text: "Complete and exhaustive", isCorrect: false },
    ],
    explanation:
      "A succinct summary communicates the key points clearly in few words.",
  },
  {
    category: "verbal",
    subSkill: "Verbal Analogies",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 30,
    prompt: "COMPASS is to DIRECTION as THERMOMETER is to:",
    options: [
      { id: "A", text: "Weather", isCorrect: false },
      { id: "B", text: "Temperature", isCorrect: true },
      { id: "C", text: "Mercury", isCorrect: false },
      { id: "D", text: "Distance", isCorrect: false },
    ],
    explanation:
      "A compass indicates direction; a thermometer measures temperature.",
  },
  {
    category: "verbal",
    subSkill: "Logical Connectors",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 35,
    prompt:
      "Choose the connector that best completes the sentence:\n'The first trial produced promising results; ______, the team repeated it with a larger sample before making a recommendation.'",
    options: [
      { id: "A", text: "therefore", isCorrect: false },
      { id: "B", text: "nevertheless", isCorrect: true },
      { id: "C", text: "for example", isCorrect: false },
      { id: "D", text: "similarly", isCorrect: false },
    ],
    explanation:
      "'Nevertheless' signals that despite promising initial results, the team still took the additional step of repeating the trial.",
  },
  {
    category: "verbal",
    subSkill: "Concise Editing",
    type: "single_select",
    difficulty: 2,
    recommendedSeconds: 30,
    prompt:
      "Which sentence is clearest and most concise?",
    options: [
      { id: "A", text: "At this point in time, we are currently reviewing the proposal.", isCorrect: false },
      { id: "B", text: "We are reviewing the proposal.", isCorrect: true },
      { id: "C", text: "The proposal is being reviewed by us at the present time.", isCorrect: false },
      { id: "D", text: "We are in the process of doing a review of the proposal.", isCorrect: false },
    ],
    explanation:
      "Option B communicates the same information directly and removes redundant phrases.",
  },
  {
    category: "analytical",
    subSkill: "Data Table Synthesis",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 40,
    prompt:
      "Which department had the greatest percentage increase in completed applications from January to February?",
    dataTable: {
      headers: ["Department", "January", "February"],
      rows: [
        ["A", "100", "120"],
        ["B", "80", "104"],
        ["C", "150", "180"],
        ["D", "50", "60"],
      ],
    },
    options: [
      { id: "A", text: "Department A", isCorrect: false },
      { id: "B", text: "Department B", isCorrect: true },
      { id: "C", text: "Department C", isCorrect: false },
      { id: "D", text: "Department D", isCorrect: false },
    ],
    explanation:
      "The percentage increases are A: 20%, B: 30%, C: 20%, and D: 20%. Department B had the largest increase.",
  },
  {
    category: "analytical",
    subSkill: "Weighted Scoring",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 40,
    prompt:
      "A candidate's final score is 70% exam score and 30% interview score. They scored 80 on the exam and 90 in the interview. What is the final score?",
    options: [
      { id: "A", text: "81", isCorrect: false },
      { id: "B", text: "83", isCorrect: true },
      { id: "C", text: "85", isCorrect: false },
      { id: "D", text: "87", isCorrect: false },
    ],
    explanation:
      "The weighted score is 0.70 × 80 + 0.30 × 90 = 56 + 27 = 83.",
  },
  {
    category: "analytical",
    subSkill: "Rates vs Volume",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 35,
    prompt:
      "Team A resolves 18 tickets per day for 5 days. Team B resolves 24 tickets per day for 3 days. Which team resolves more tickets, and by how many?",
    options: [
      { id: "A", text: "Team A by 18", isCorrect: true },
      { id: "B", text: "Team B by 18", isCorrect: false },
      { id: "C", text: "Team A by 6", isCorrect: false },
      { id: "D", text: "They resolve the same number.", isCorrect: false },
    ],
    explanation:
      "Team A resolves 18 × 5 = 90 tickets; Team B resolves 24 × 3 = 72. Team A resolves 18 more.",
  },
  {
    category: "analytical",
    subSkill: "Set Overlap",
    type: "single_select",
    difficulty: 4,
    recommendedSeconds: 40,
    prompt:
      "In a group of 80 people, 46 use tool A, 38 use tool B, and 12 use neither. How many use both tools?",
    options: [
      { id: "A", text: "12", isCorrect: false },
      { id: "B", text: "16", isCorrect: true },
      { id: "C", text: "20", isCorrect: false },
      { id: "D", text: "26", isCorrect: false },
    ],
    explanation:
      "At least one tool is used by 80 − 12 = 68 people. By inclusion-exclusion, both = 46 + 38 − 68 = 16.",
  },
  {
    category: "analytical",
    subSkill: "Data Interpretation",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 35,
    prompt:
      "A store recorded 240 orders on Monday and 300 on Tuesday. By what percentage did orders increase from Monday to Tuesday?",
    options: [
      { id: "A", text: "20%", isCorrect: false },
      { id: "B", text: "25%", isCorrect: true },
      { id: "C", text: "60%", isCorrect: false },
      { id: "D", text: "80%", isCorrect: false },
    ],
    explanation:
      "The increase was 60 orders. Relative to Monday, 60 ÷ 240 = 0.25, or 25%.",
  },
  {
    category: "problem_solving",
    subSkill: "Critical Path Dependencies",
    type: "single_select",
    difficulty: 4,
    recommendedSeconds: 45,
    prompt:
      "A project has three tasks: A takes 4 days; B takes 6 days and can start immediately; C takes 3 days and can start only after A and B are both finished. What is the earliest completion time?",
    options: [
      { id: "A", text: "7 days", isCorrect: false },
      { id: "B", text: "9 days", isCorrect: true },
      { id: "C", text: "10 days", isCorrect: false },
      { id: "D", text: "13 days", isCorrect: false },
    ],
    explanation:
      "A and B run in parallel, so both are finished after 6 days. C then takes 3 days, for a total of 9.",
  },
  {
    category: "problem_solving",
    subSkill: "Cost Optimization",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 40,
    prompt:
      "A team must purchase at least 100 storage units. Vendor A sells packs of 20 for $90; Vendor B sells packs of 25 for $105. What is the lowest cost that meets the requirement?",
    options: [
      { id: "A", text: "$420", isCorrect: true },
      { id: "B", text: "$450", isCorrect: false },
      { id: "C", text: "$525", isCorrect: false },
      { id: "D", text: "$540", isCorrect: false },
    ],
    explanation:
      "Four packs from Vendor B provide exactly 100 units for $420. Three B packs plus one A pack provide only 95 units for $405; other combinations that reach 100 units cost at least $420.",
  },
  {
    category: "problem_solving",
    subSkill: "Scheduling",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 40,
    prompt:
      "A meeting must last 45 minutes and finish by 12:00. The only available start times are 10:45, 11:00, and 11:30. What is the latest valid start time?",
    options: [
      { id: "A", text: "10:45", isCorrect: false },
      { id: "B", text: "11:00", isCorrect: true },
      { id: "C", text: "11:30", isCorrect: false },
      { id: "D", text: "None of these", isCorrect: false },
    ],
    explanation:
      "Starting at 11:00 ends at 11:45. Starting at 11:30 ends at 12:15, so 11:00 is the latest valid option.",
  },
  {
    category: "problem_solving",
    subSkill: "Capacity & Net Rates",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 35,
    prompt:
      "A queue starts with 720 jobs. A worker processes 35 jobs per minute while 11 new jobs arrive each minute. How many minutes will it take to clear the queue?",
    options: [
      { id: "A", text: "24 minutes", isCorrect: false },
      { id: "B", text: "30 minutes", isCorrect: true },
      { id: "C", text: "36 minutes", isCorrect: false },
      { id: "D", text: "60 minutes", isCorrect: false },
    ],
    explanation:
      "The queue shrinks by 35 − 11 = 24 jobs per minute. Clearing 720 jobs takes 720 ÷ 24 = 30 minutes.",
  },
  {
    category: "problem_solving",
    subSkill: "Resource Allocation",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 40,
    prompt:
      "A workshop needs 3 facilitators for every 20 participants. What is the minimum number of facilitators needed for 51 participants?",
    options: [
      { id: "A", text: "6", isCorrect: false },
      { id: "B", text: "7", isCorrect: false },
      { id: "C", text: "8", isCorrect: true },
      { id: "D", text: "9", isCorrect: false },
    ],
    explanation:
      "The ratio is 3/20 facilitator per participant. For 51 participants, 51 × 3/20 = 7.65, so at least 8 whole facilitators are needed.",
  },
  {
    category: "computational_thinking",
    subSkill: "Algorithm Tracing",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 40,
    prompt: "What value does this algorithm return for n = 4?",
    codeSnippet: `total = 0
FOR i FROM 1 TO n:
    total = total + i * i
RETURN total`,
    options: [
      { id: "A", text: "16", isCorrect: false },
      { id: "B", text: "20", isCorrect: false },
      { id: "C", text: "30", isCorrect: true },
      { id: "D", text: "40", isCorrect: false },
    ],
    explanation:
      "The algorithm adds 1² + 2² + 3² + 4² = 1 + 4 + 9 + 16 = 30.",
  },
  {
    category: "computational_thinking",
    subSkill: "Boolean Logic",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 35,
    prompt:
      "A system grants access when a user is an administrator OR (a staff member AND has a valid token). A user is not an administrator, is a staff member, and has no valid token. Is access granted?",
    options: [
      { id: "A", text: "Yes, because the user is staff.", isCorrect: false },
      { id: "B", text: "Yes, because the rule uses OR.", isCorrect: false },
      { id: "C", text: "No, because neither condition is satisfied.", isCorrect: true },
      { id: "D", text: "Cannot be determined.", isCorrect: false },
    ],
    explanation:
      "The administrator condition is false, and the second condition is false because the token is invalid. False OR false is false.",
  },
  {
    category: "computational_thinking",
    subSkill: "Loop Tracing",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 35,
    prompt: "What value is printed when this loop finishes?",
    codeSnippet: `x = 2
WHILE x < 20:
    x = x * 2
PRINT x`,
    options: [
      { id: "A", text: "16", isCorrect: false },
      { id: "B", text: "20", isCorrect: false },
      { id: "C", text: "32", isCorrect: true },
      { id: "D", text: "40", isCorrect: false },
    ],
    explanation:
      "The values are 2, 4, 8, 16, then 32. At 32 the condition x < 20 is false, so 32 is printed.",
  },
  {
    category: "computational_thinking",
    subSkill: "Array Traversal",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 35,
    prompt:
      "Given A = [3, 6, 2, 8], what value is returned by this algorithm?",
    codeSnippet: `sum = 0
FOR each value v in A:
    IF v > 4:
        sum = sum + v
RETURN sum`,
    options: [
      { id: "A", text: "8", isCorrect: false },
      { id: "B", text: "14", isCorrect: true },
      { id: "C", text: "19", isCorrect: false },
      { id: "D", text: "20", isCorrect: false },
    ],
    explanation:
      "Only 6 and 8 are greater than 4, so the returned sum is 6 + 8 = 14.",
  },
  {
    category: "computational_thinking",
    subSkill: "Algorithmic Efficiency",
    type: "single_select",
    difficulty: 4,
    recommendedSeconds: 35,
    prompt:
      "An algorithm checks every item in a list exactly once. If the list size doubles, approximately how does the number of checks change?",
    options: [
      { id: "A", text: "It stays the same.", isCorrect: false },
      { id: "B", text: "It doubles.", isCorrect: true },
      { id: "C", text: "It becomes four times larger.", isCorrect: false },
      { id: "D", text: "It becomes logarithmic.", isCorrect: false },
    ],
    explanation:
      "One check per item is linear, or O(n). Doubling n therefore doubles the number of checks.",
  },
  {
    category: "communication",
    subSkill: "Written Action Extraction",
    type: "multi_select",
    difficulty: 3,
    recommendedSeconds: 40,
    prompt:
      "Your manager writes: 'Please send the revised budget by 3 PM Thursday. If Finance has not confirmed the figures by noon, message me before sending anything. I will book the review meeting.' Which actions are yours? (Select ALL that apply)",
    options: [
      { id: "A", text: "Send the revised budget by 3 PM Thursday, if the figures are confirmed.", isCorrect: true },
      { id: "B", text: "Message your manager before sending if Finance has not confirmed by noon.", isCorrect: true },
      { id: "C", text: "Book the review meeting.", isCorrect: false },
      { id: "D", text: "Send the budget at noon even if the figures are unconfirmed.", isCorrect: false },
    ],
    explanation:
      "You must send the budget by the deadline and contact your manager if confirmation is missing at noon. The manager owns booking the meeting.",
  },
  {
    category: "communication",
    subSkill: "Professional Communication",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 35,
    prompt:
      "A teammate's review is blocking your task, and the agreed deadline is approaching. What is the best message to send?",
    options: [
      { id: "A", text: "Why are you ignoring my work?", isCorrect: false },
      { id: "B", text: "I need your review of the payment change by 2 PM to meet today's release. Is that timing workable, or should we agree on another reviewer?", isCorrect: true },
      { id: "C", text: "I will tell the whole team you caused the delay.", isCorrect: false },
      { id: "D", text: "Never mind; I will merge it without review.", isCorrect: false },
    ],
    explanation:
      "The message is specific about the request and impact, sets a clear time, and offers a constructive way to resolve a conflict.",
  },
  {
    category: "communication",
    subSkill: "Meeting Communication",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 35,
    prompt:
      "A meeting is running over, and two agenda items remain. What is the most effective response?",
    options: [
      { id: "A", text: "End the call without telling anyone.", isCorrect: false },
      { id: "B", text: "Summarize the decisions so far, check whether the remaining items need discussion now, and agree on an owner or follow-up if time is short.", isCorrect: true },
      { id: "C", text: "Continue indefinitely until every topic is covered.", isCorrect: false },
      { id: "D", text: "Skip the remaining items and assume everyone agrees.", isCorrect: false },
    ],
    explanation:
      "A brief recap and explicit prioritization preserve decisions while respecting participants' time and assigning follow-up clearly.",
  },
  {
    category: "communication",
    subSkill: "Written Precision",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 35,
    prompt:
      "A policy says: 'Requests received after 5 PM are processed the next business day. Priority requests require approval from a department lead.' A priority request arrives at 5:20 PM on Friday without approval. What follows?",
    options: [
      { id: "A", text: "It must be processed immediately because it is a priority.", isCorrect: false },
      { id: "B", text: "It is processed the next business day and requires department-lead approval to receive priority handling.", isCorrect: true },
      { id: "C", text: "It is automatically rejected.", isCorrect: false },
      { id: "D", text: "It is processed on Saturday without approval.", isCorrect: false },
    ],
    explanation:
      "The after-hours rule moves processing to the next business day, while priority handling separately requires lead approval.",
  },
  {
    category: "communication",
    subSkill: "Constructive Feedback",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 35,
    prompt:
      "You notice a colleague's report has several unclear charts. Which feedback is most constructive?",
    options: [
      { id: "A", text: "This report is confusing and badly done.", isCorrect: false },
      { id: "B", text: "The report is useless.", isCorrect: false },
      { id: "C", text: "Could you label the axes on charts 2 and 3 and add the date range? That would make the trend easier to interpret.", isCorrect: true },
      { id: "D", text: "You should know how to make charts by now.", isCorrect: false },
    ],
    explanation:
      "Specific, actionable feedback identifies the issue and a practical improvement without attacking the person.",
  },
  {
    category: "critical_thinking",
    subSkill: "Assumptions & Fallacies",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 40,
    prompt:
      "A manager says, 'We should adopt Tool X because every leading company uses it.' Which weakness is most apparent?",
    options: [
      { id: "A", text: "It assumes popularity proves the tool is suitable for this team's needs.", isCorrect: true },
      { id: "B", text: "It attacks the people who built other tools.", isCorrect: false },
      { id: "C", text: "It proves Tool X is too expensive.", isCorrect: false },
      { id: "D", text: "It relies on a mathematical calculation.", isCorrect: false },
    ],
    explanation:
      "Other companies' adoption does not by itself establish that Tool X fits this team's requirements, constraints, or costs.",
  },
  {
    category: "critical_thinking",
    subSkill: "Evaluating Evidence",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 40,
    prompt:
      "A company claims a new onboarding guide reduces setup time. Which evidence would best support the claim?",
    options: [
      { id: "A", text: "One employee says the guide looks professional.", isCorrect: false },
      { id: "B", text: "A controlled comparison shows similar new hires completed setup faster with the guide than without it.", isCorrect: true },
      { id: "C", text: "The guide is longer than the previous document.", isCorrect: false },
      { id: "D", text: "The guide's author believes it is helpful.", isCorrect: false },
    ],
    explanation:
      "A controlled comparison of similar users directly measures the claimed outcome and reduces alternative explanations.",
  },
  {
    category: "critical_thinking",
    subSkill: "Causal Reasoning",
    type: "single_select",
    difficulty: 4,
    recommendedSeconds: 40,
    prompt:
      "After a company introduced flexible hours, employee satisfaction rose. Which additional information would be most useful before concluding that flexible hours caused the increase?",
    options: [
      { id: "A", text: "Whether satisfaction also rose in a comparable group that did not receive flexible hours.", isCorrect: true },
      { id: "B", text: "The color used in the company's logo.", isCorrect: false },
      { id: "C", text: "Whether the policy document used a large font.", isCorrect: false },
      { id: "D", text: "The number of desks in the office.", isCorrect: false },
    ],
    explanation:
      "A comparable group helps distinguish the policy's effect from broader changes that may have raised satisfaction at the same time.",
  },
  {
    category: "critical_thinking",
    subSkill: "Making Inferences",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 40,
    prompt:
      "Passage: 'The library extended its weekday hours. Visits after 6 PM increased during the following month.' Which statement is directly supported?",
    options: [
      { id: "A", text: "The extended hours caused all of the increase.", isCorrect: false },
      { id: "B", text: "More visits occurred after 6 PM during the month after the hours were extended.", isCorrect: true },
      { id: "C", text: "Weekend visits also increased.", isCorrect: false },
      { id: "D", text: "Every visitor prefers evening hours.", isCorrect: false },
    ],
    explanation:
      "The passage states that evening visits increased after the change, but it does not establish causation or make claims about weekends or every visitor.",
  },
  {
    category: "critical_thinking",
    subSkill: "Strengthening Arguments",
    type: "single_select",
    difficulty: 4,
    recommendedSeconds: 40,
    prompt:
      "Argument: 'The team should add an automated reminder because missed appointments are costly.' Which evidence would most strengthen this argument?",
    options: [
      { id: "A", text: "A pilot found that reminders reduced missed appointments, and the savings exceeded the reminder system's cost.", isCorrect: true },
      { id: "B", text: "The team's office recently changed its meeting-room layout.", isCorrect: false },
      { id: "C", text: "Some employees prefer phone calls to email.", isCorrect: false },
      { id: "D", text: "The reminder system has several customizable colors.", isCorrect: false },
    ],
    explanation:
      "The pilot directly supports both the expected reduction in missed appointments and the claim that the change is worthwhile.",
  },
  {
    category: "quantitative",
    subSkill: "Algebraic Reasoning",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 35,
    prompt:
      "A team orders 4 identical notebooks and pays a $6 delivery fee. The total is $34. What is the price of one notebook?",
    options: [
      { id: "A", text: "$6", isCorrect: false },
      { id: "B", text: "$7", isCorrect: true },
      { id: "C", text: "$8", isCorrect: false },
      { id: "D", text: "$10", isCorrect: false },
    ],
    explanation:
      "The notebooks cost $34 − $6 = $28 in total. Each costs $28 ÷ 4 = $7.",
  },
  {
    category: "verbal",
    subSkill: "Sentence Structure",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 35,
    prompt: "Which sentence is grammatically correct?",
    options: [
      { id: "A", text: "Each of the applicants have submitted a portfolio.", isCorrect: false },
      { id: "B", text: "Each of the applicants has submitted a portfolio.", isCorrect: true },
      { id: "C", text: "Each of the applicants were submitting a portfolio.", isCorrect: false },
      { id: "D", text: "Each of the applicants are submitted a portfolio.", isCorrect: false },
    ],
    explanation:
      "'Each' is singular, so it takes the singular verb 'has'.",
  },
  {
    category: "analytical",
    subSkill: "Data Table Synthesis",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 40,
    prompt:
      "Which branch had the highest revenue per employee in March?",
    dataTable: {
      headers: ["Branch", "March Revenue ($)", "Employees"],
      rows: [
        ["North", "120,000", "12"],
        ["South", "150,000", "20"],
        ["East", "96,000", "8"],
        ["West", "132,000", "12"],
      ],
    },
    options: [
      { id: "A", text: "North", isCorrect: false },
      { id: "B", text: "South", isCorrect: false },
      { id: "C", text: "East", isCorrect: true },
      { id: "D", text: "West", isCorrect: false },
    ],
    explanation:
      "Revenue per employee is North $10,000, South $7,500, East $12,000, and West $11,000. East is highest.",
  },
  {
    category: "problem_solving",
    subSkill: "Priority Matrix Triage",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 40,
    prompt:
      "Tickets are prioritized by severity first, then by number of affected users. Critical outranks High, which outranks Moderate. Which ticket should be handled first?\n• A: High severity, 900 users\n• B: Critical severity, 40 users\n• C: High severity, 1,200 users\n• D: Moderate severity, 2,000 users",
    options: [
      { id: "A", text: "Ticket A", isCorrect: false },
      { id: "B", text: "Ticket B", isCorrect: true },
      { id: "C", text: "Ticket C", isCorrect: false },
      { id: "D", text: "Ticket D", isCorrect: false },
    ],
    explanation:
      "Severity is the primary rule. Ticket B is the only Critical ticket, so it ranks first regardless of its smaller user impact.",
  },
  {
    category: "computational_thinking",
    subSkill: "Recursion",
    type: "single_select",
    difficulty: 4,
    recommendedSeconds: 40,
    prompt: "What does countDown(4) return?",
    codeSnippet: `function countDown(n):
    if n <= 0:
        return 0
    return 1 + countDown(n - 1)`,
    options: [
      { id: "A", text: "3", isCorrect: false },
      { id: "B", text: "4", isCorrect: true },
      { id: "C", text: "5", isCorrect: false },
      { id: "D", text: "10", isCorrect: false },
    ],
    explanation:
      "The function adds 1 for n = 4, 3, 2, and 1, then returns 0 at n = 0. The result is 4.",
  },
  {
    category: "communication",
    subSkill: "Professional Email Etiquette",
    type: "multi_select",
    difficulty: 3,
    recommendedSeconds: 40,
    prompt:
      "You are sending a client a project delay update. Which practices are appropriate? (Select ALL that apply)",
    options: [
      { id: "A", text: "Use a subject line that names the project and the delay.", isCorrect: true },
      { id: "B", text: "State the impact and the revised delivery date clearly.", isCorrect: true },
      { id: "C", text: "Copy unrelated recipients to increase pressure on the team.", isCorrect: false },
      { id: "D", text: "Use blame-focused language before confirming the cause.", isCorrect: false },
    ],
    explanation:
      "A useful client update is specific and transparent about impact and next steps, while avoiding unnecessary recipients and unsupported blame.",
  },
  {
    category: "critical_thinking",
    subSkill: "Recognizing Assumptions",
    type: "single_select",
    difficulty: 3,
    recommendedSeconds: 40,
    prompt:
      "Argument: 'We should move the support team to a new office because the new office has more meeting rooms.' Which assumption is most necessary to this argument?",
    options: [
      { id: "A", text: "The team needs additional meeting-room capacity, and that need justifies the move.", isCorrect: true },
      { id: "B", text: "Every employee prefers working in an office.", isCorrect: false },
      { id: "C", text: "The current office has no meeting rooms at all.", isCorrect: false },
      { id: "D", text: "The new office is located in another country.", isCorrect: false },
    ],
    explanation:
      "The stated advantage supports moving only if additional meeting-room capacity is a real need important enough to justify the change.",
  },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Question.deleteMany({});
    const inserted = await Question.insertMany(questions);
    console.log(
      `Seeded ${inserted.length} questions across 8 skills into Vett!`,
    );
    process.exit(0);
  } catch (err) {
    console.error("Seeding error:", err);
    process.exit(1);
  }
}

seed();
