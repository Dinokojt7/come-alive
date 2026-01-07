#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

console.log("Wedding/Events Website Setup Wizard");
console.log("======================================\n");

const questions = [
  { key: "businessName", text: "Business/Venue name: " },
  { key: "tagline", text: "Tagline: " },
  { key: "area", text: "Area/Location (e.g., Cape Town): " },
  { key: "middleSectionHeader", text: "Middle section header text: " },
  { key: "businessEmail", text: "Business email: " },
  { key: "businessPhone", text: "Business phone: " },
  { key: "address", text: "Full address: " },
  { key: "primaryColor", text: "Primary color (hex e.g., #8B4513): " },
  { key: "secondaryColor", text: "Secondary color (hex e.g., #F5F5F5): " },
  { key: "accentColor", text: "Accent color (hex e.g., #D4AF37): " },
  { key: "websiteUrl", text: "Website URL (without https://): " },
];

const answers = {};

function askQuestion(index) {
  if (index >= questions.length) {
    processAnswers();
    return;
  }

  const question = questions[index];
  rl.question(question.text, (answer) => {
    answers[question.key] = answer.trim();
    askQuestion(index + 1);
  });
}

function processAnswers() {
  console.log("\nProcessing your configuration...\n");

  updateThemeColors(
    answers.primaryColor,
    answers.secondaryColor,
    answers.accentColor,
  );
  createClientDataFile(answers);
  createSpecializationsData();
  createGalleryData();
  updatePackageJson(answers.businessName);

  console.log("\nWedding Template Setup Complete!");
  console.log("\nNext steps:");
  console.log("1. Add images to /public/media/");
  console.log("2. Add gallery images to /public/gallery/");
  console.log("3. Run: npm run dev");
  console.log(`\nYour wedding site is ready for: ${answers.businessName}`);

  rl.close();
}

function updateThemeColors(primary, secondary, accent) {
  const constantsPath = path.join(__dirname, "src/config/constants.js");

  const colorsContent = `  colors: {
    primary: '${primary}',
    secondary: '${secondary}',
    accent: '${accent}',
    text: {
      primary: '#1F2937',
      secondary: '#6B7280',
      light: '#FFFFFF'
    }
  },`;

  try {
    let content = fs.readFileSync(constantsPath, "utf8");
    const colorsRegex = /colors: \{[\s\S]*?\},/;
    content = content.replace(colorsRegex, colorsContent);
    fs.writeFileSync(constantsPath, content);
    console.log("Updated theme colors");
  } catch (error) {
    console.error("Error updating colors:", error);
  }
}

function createClientDataFile(answers) {
  const clientDataPath = path.join(__dirname, "src/data/clientData.json");

  const clientData = {
    business: {
      name: answers.businessName,
      tagline: answers.tagline,
      area: answers.area,
      middleSectionHeader: answers.middleSectionHeader,
      email: answers.businessEmail,
      phone: answers.businessPhone,
      address: answers.address,
      logo: "/media/logo.svg",
    },
    hero: {
      title: `A wedding venue as extraordinary as your story, right here in ${answers.area}.`,
      image: "/media/hero-image.jpg",
    },
    navigation: {
      left: ["Home", "About", "Venue"],
      right: ["Gallery", "Contact Us"],
    },
    social: [
      {
        platform: "instagram",
        handle: answers.businessName.toLowerCase().replace(/\s+/g, ""),
      },
      {
        platform: "facebook",
        handle: answers.businessName.toLowerCase().replace(/\s+/g, ""),
      },
      {
        platform: "whatsapp",
        handle: answers.businessPhone.replace(/\D/g, ""),
      },
    ],
    packages: {
      title: "Packages to Suit Every Celebration",
      subtitle: "View our 2025/2026 wedding packages",
    },
    footer: {
      title: "Let's Tie the Knot Together",
      downloadText: "Download our 2025 & 2026 wedding packages",
      services: ["Home", "About", "Venue", "Gallery", "Contact Us"],
    },
  };

  try {
    fs.writeFileSync(clientDataPath, JSON.stringify(clientData, null, 2));
    console.log("Created clientData.json");
  } catch (error) {
    console.error("Error creating clientData.json:", error);
  }
}

function createSpecializationsData() {
  const specPath = path.join(__dirname, "src/data/specializations.json");

  const data = [
    {
      id: 1,
      title: "Venue hire",
      icon: "/media/icons/venue.png",
      description:
        "Exclusive access to our beautiful indoor and outdoor venues for your entire celebration.",
    },
    {
      id: 2,
      title: "Standard Dining Sets",
      icon: "/media/icons/dining.png",
      description:
        "Elegant table settings with fine china, crystal glassware, and premium cutlery for all guests.",
    },
    {
      id: 3,
      title: "Bridal Suite & Grooms Room",
      icon: "/media/icons/bridal.png",
      description:
        "Private, luxuriously appointed suites for bridal party preparation and relaxation.",
    },
    {
      id: 4,
      title: "Honeymoon Suite",
      icon: "/media/icons/honeymoon.png",
      description:
        "Complimentary overnight stay in our premium suite with champagne breakfast.",
    },
    {
      id: 5,
      title: "Dedicated Wedding Coordinator & Staff",
      icon: "/media/icons/coordinator.png",
      description:
        "Professional coordinator and attentive staff to ensure flawless execution of your day.",
    },
    {
      id: 6,
      title: "Personal in-house DJ",
      icon: "/media/icons/dj.png",
      description:
        "Custom music curation and professional sound system with experienced DJ.",
    },
    {
      id: 7,
      title: "Flowers",
      icon: "/media/icons/flowers.png",
      description:
        "Beautiful floral arrangements including bouquets, centerpieces, and venue decor.",
    },
    {
      id: 8,
      title: "Photographer",
      icon: "/media/icons/photographer.png",
      description:
        "Professional photography package with edited digital album and prints.",
    },
  ];

  try {
    fs.writeFileSync(specPath, JSON.stringify(data, null, 2));
    console.log("Created specializations.json with PNG paths");
  } catch (error) {
    console.error("Error creating specializations.json:", error);
  }
}

function createGalleryData() {
  const galleryPath = path.join(__dirname, "src/data/galleryData.json");

  const data = [
    {
      id: 1,
      title: "Elopement Package",
      subtitle: "Intimate celebrations for up to 20 guests",
      image: "/gallery/gallery1.jpg",
      button: "Contact us",
    },
    {
      id: 2,
      title: "January 2026 Elopement Package",
      subtitle: "Special summer package with garden ceremony",
      image: "/gallery/gallery2.jpg",
      button: "Contact us",
    },
    {
      id: 3,
      title: "2026 Inclusive Packages",
      subtitle: "Complete wedding solution for 50-200 guests",
      image: "/gallery/gallery3.jpg",
      button: "Contact us",
    },
  ];

  try {
    fs.writeFileSync(galleryPath, JSON.stringify(data, null, 2));
    console.log("Created galleryData.json");
  } catch (error) {
    console.error("Error creating galleryData.json:", error);
  }
}

function updatePackageJson(businessName) {
  const packagePath = path.join(__dirname, "package.json");

  try {
    const packageJson = JSON.parse(fs.readFileSync(packagePath, "utf8"));
    packageJson.name = businessName.toLowerCase().replace(/\s+/g, "-");
    packageJson.description = `Wedding/Events website for ${businessName}`;
    packageJson.scripts.setup = "node setup-wedding.js";
    fs.writeFileSync(packagePath, JSON.stringify(packageJson, null, 2));
    console.log("Updated package.json");
  } catch (error) {
    console.error("Error updating package.json:", error);
  }
}

askQuestion(0);
