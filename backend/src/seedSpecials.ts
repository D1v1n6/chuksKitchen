import dotenv from "dotenv";
import connectDB from "./config/db";
import Product from "./models/Product";
import Special from "./models/Special";

dotenv.config();

const seedSpecials = async () => {
  try {
    await connectDB();
    await Special.deleteMany({});

    const chocolateCake = await Product.findOne({ name: "Chocolate Cake" });
    const glazedDoughnut = await Product.findOne({ name: "Glazed Doughnut" });

    if (!chocolateCake || !glazedDoughnut) {
      console.error(
        "Products not found. Please ensure they exist in the database.",
      );
      process.exit(1);
    }

    const specials = [
      {
        product: chocolateCake._id,
        title: "Chocolate Cake Special",
        label: "Limited Time Offer",
        originalPrice: 34000,
        discountedPrice: 28000,
       endsAt: new Date("2026-12-25T23:59:59"),
      },
      {
        product: glazedDoughnut._id,
        title: "Glazed Doughnut Special",
        label: "Limited offer",
        originalPrice: 5500,
        discountedPrice: 4500,
        endsAt: new Date("2026-12-31T23:59:59"),
      },
    ];

    await Special.insertMany(specials);
    console.log("Specials seeded successfully");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding specials:", error);
    process.exit(1);
  }
};

seedSpecials();
