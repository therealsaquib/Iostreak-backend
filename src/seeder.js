import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import User from "./models/user.js"; 

dotenv.config({ path: "./.env" });

const seedUsers = async () => {
  try {
    
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      dbName: process.env.DB_NAME, 
    });

    console.log("MongoDB connected!");

    // Clear existing users
    await User.deleteMany();

    // Seed data
    const users = [
      {
        id: 1,
        name: "User One",
        college: "MIT COLLEGE PUNE",
        email: "user1@gmail.com",
        password: "password123",
        isAdmin: true,
      },
      {
        id: 2,
        name: "User Two",
        college: "G H RAISONI COLLEGE JALGAON",
        email: "user2@gmail.com",
        password: "userpass123",
        isAdmin: false,
      },
      {
        id: 3,
        name: "User Three",
        college: "R C PATEL COLLEGE SHIRPUR",
        email: "user3@gmail.com",
        password: "adminpass456",
        isAdmin: true,
      },
      {
        id: 4,
        name: "User Four",
        college: "D Y PATIL COLLEGE PUNE",
        email: "user4@gmail.com",
        password: "userpass123",
        isAdmin: false,
      },
      {
        id: 5,
        name: "User Five",
        college: "MET COLLEGE NASHIK",
        email: "user5@gmail.com",
        password: "userpass456",
        isAdmin: false,
      },
      {
        id: 6,
        name: "User Six",
        college: "NMU UNIVERSITY JALGAON",
        email: "user6@gmail.com",
        password: "userpass789",
        isAdmin: false,
      },
    ];

    // Hash passwords and insert users
    for (const user of users) {
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(user.password, salt);
    }

    await User.insertMany(users);
    console.log("Users seeded successfully!");
    process.exit();
  } catch (error) {
    console.error("Error seeding users:", error);
    process.exit(1);
  }
};

seedUsers();
