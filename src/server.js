import express from "express";
import cors from "cors";
import healthRoutes from "./routes/healthRoutes.js";
import skillRoutes from "./routes/skillRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";
import { config } from "./config/env.js";
import { connectToDatabase } from "./config/db.js";
import { errorHandler } from "./middlewares/errorHandler.js";

const app = express();
const PORT = config.PORT;

app.use(cors());
app.use(express.json());
app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
});

app.get("/", (req, res) => {
    res.send("Hello World!\n");
});
app.use("/health", healthRoutes);
app.use("/skill", skillRoutes);
app.use("/booking", bookingRoutes)

app.use((req, res) => {
    res.status(404).json({ error: "Not Found" });
});
app.use(errorHandler);

(async () => {
    try {
        await connectToDatabase();
        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.log("Failed to connect:", error);
        process.exit(1);
    }
})();


process.on("unhandledRejection", (reason, promise) => {
    console.error("Unhandled Rejection at :", promise, "Reason :", reason);
})

process.on("uncaughtException", (error) => {
    console.error("Uncaught Exceprion: ", error);
})