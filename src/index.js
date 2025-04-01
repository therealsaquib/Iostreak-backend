// import dotenv from "dotenv";
// dotenv.config({ path: "./.env" });

// import connectDB from "./db/index.js";
// import { app } from "./app.js";

// connectDB()

//     .then(() => {
//         app.listen(process.env.PORT || 5000, () => {
//             console.log("server is running on port", process.env.PORT);
//         })
//     })
//     .catch((err) => {
//         console.log("MongoDB connection fiald !!!", err);
//     });

import dotenv from "dotenv";
dotenv.config({ path: "./.env" });

import connectDB from "./db/index.js";  // Assuming this handles MongoDB connection
import { app } from "./app.js";

const startServer = async () => {
    try {
        await connectDB();
        const PORT = process.env.PORT || 5000;
        app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    } catch (error) {
        console.error("MongoDB connection failed!!!", error);
    }
};

startServer();
