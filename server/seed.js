const mongoose = require("mongoose");
require("dotenv").config({ path: "../.env" });

const Medicine = require("./models/Medicine");

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/medicinefinder";

const seedData = [
  {
    name: "Paracetamol",
    category: "Pain Relief / Antipyretic",
    description: "A common pain reliever and fever reducer used for mild to moderate pain.",
    alternatives: ["Ibuprofen", "Aspirin", "Naproxen", "Diclofenac"],
    sideEffects: ["Liver damage (overdose)", "Nausea", "Rash"],
  },
  {
    name: "Ibuprofen",
    category: "Pain Relief / Anti-inflammatory",
    description: "An NSAID used to reduce fever, pain, and inflammation.",
    alternatives: ["Paracetamol", "Naproxen", "Aspirin", "Celecoxib"],
    sideEffects: ["Stomach upset", "Heartburn", "Dizziness", "Kidney issues"],
  },
  {
    name: "Amoxicillin",
    category: "Antibiotic",
    description: "A penicillin-type antibiotic used to treat bacterial infections.",
    alternatives: ["Azithromycin", "Doxycycline", "Ciprofloxacin", "Clarithromycin"],
    sideEffects: ["Diarrhea", "Rash", "Nausea", "Vomiting"],
  },
  {
    name: "Azithromycin",
    category: "Antibiotic",
    description: "A macrolide antibiotic used to treat various bacterial infections.",
    alternatives: ["Amoxicillin", "Clarithromycin", "Doxycycline", "Erythromycin"],
    sideEffects: ["Nausea", "Diarrhea", "Abdominal pain", "Headache"],
  },
  {
    name: "Metformin",
    category: "Antidiabetic",
    description: "First-line medication for type 2 diabetes management.",
    alternatives: ["Glipizide", "Sitagliptin", "Empagliflozin", "Pioglitazone"],
    sideEffects: ["Nausea", "Diarrhea", "Stomach upset", "Lactic acidosis (rare)"],
  },
  {
    name: "Atorvastatin",
    category: "Cholesterol / Statin",
    description: "A statin used to lower blood cholesterol and prevent cardiovascular disease.",
    alternatives: ["Rosuvastatin", "Simvastatin", "Pravastatin", "Lovastatin"],
    sideEffects: ["Muscle pain", "Liver enzyme changes", "Headache", "Digestive issues"],
  },
  {
    name: "Omeprazole",
    category: "Antacid / PPI",
    description: "A proton pump inhibitor used to treat acid reflux and stomach ulcers.",
    alternatives: ["Pantoprazole", "Esomeprazole", "Lansoprazole", "Ranitidine"],
    sideEffects: ["Headache", "Diarrhea", "Nausea", "Abdominal pain"],
  },
  {
    name: "Cetirizine",
    category: "Antihistamine / Allergy",
    description: "An antihistamine used to relieve allergy symptoms.",
    alternatives: ["Loratadine", "Fexofenadine", "Levocetirizine", "Diphenhydramine"],
    sideEffects: ["Drowsiness", "Dry mouth", "Headache", "Fatigue"],
  },
  {
    name: "Aspirin",
    category: "Pain Relief / Blood Thinner",
    description: "Used for pain relief, fever reduction, and as a blood thinner.",
    alternatives: ["Paracetamol", "Ibuprofen", "Clopidogrel", "Naproxen"],
    sideEffects: ["Stomach bleeding", "Nausea", "Tinnitus", "Allergic reaction"],
  },
  {
    name: "Amlodipine",
    category: "Antihypertensive / Calcium Channel Blocker",
    description: "Used to treat high blood pressure and angina.",
    alternatives: ["Nifedipine", "Felodipine", "Lisinopril", "Valsartan"],
    sideEffects: ["Swollen ankles", "Flushing", "Headache", "Dizziness"],
  },
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Connected to MongoDB");

    await Medicine.deleteMany({});
    console.log("Cleared existing data");

    await Medicine.insertMany(seedData);
    console.log(`✅ Seeded ${seedData.length} medicines successfully!`);

    process.exit(0);
  } catch (err) {
    console.error("Seed error:", err);
    process.exit(1);
  }
}

seed();
