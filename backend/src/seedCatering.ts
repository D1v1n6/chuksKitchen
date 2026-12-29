import dotenv from "dotenv";
import connectDB from "./config/db";
import CateringPackage from "./models/CateringPackage";

dotenv.config();

const packages = [
  {
    name: "Small Gathering",
    description:
      "A simple catering package for intimate events and gatherings.",
    image: "",
    serves: "10-15 people",
    items: ["Jollof Rice", "Fried Chicken", "Small Chops", "Soft Drinks"],
    startingPrice: 45000,
  },
  {
    name: "Birthday Package",
    description: "A complete package for birthday celebrations.",
    image: "",
    serves: "20-25 people",
    items: ["Jollof Rice", "Fried Chicken", "Small Chops", "Drinks", "Cake"],
    startingPrice: 85000,
  },
  {
    name: "Corporate Package",
    description:
      "A convenient catering package for meetings and corporate events.",
    image: "",
    serves: "30-40 people",
    items: ["Jollof Rice", "Chicken", "Small Chops", "Drinks", "Dessert"],
    startingPrice: 140000,
  },
];

const seedCatering = async () => {
  try {
    await connectDB();

    await CateringPackage.deleteMany({});

    await CateringPackage.insertMany(packages);

    console.log("Catering packages seed successfully");

    process.exit(0);
  } catch (error) {
    console.error("Error seeding catering packages:", error);
    process.exit(1);
  }
};

seedCatering();
