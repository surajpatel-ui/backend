const mongoose = require("mongoose");
const User = require("../models/user");

async function seed() {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/todaysAdmin");
        console.log("Connected");

        const email = "admin@example.com";
        const exists = await User.findOne({ email });

        if (exists) {
            console.log("Admin exists");
        } else {
            console.log("Creating admin...");
            await User.create({
                name: "Admin User",
                email: email,
                password: "adminpassword",
                role: "admin"
            });
            console.log("Admin created");
        }
        process.exit(0);
    } catch (err) {
        console.error("SEED ERROR:");
        console.error(err.message);
        process.exit(1);
    }
}

seed();
