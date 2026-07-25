import express from "express";
import cors from "cors";
import healthRoutes from "./routes/healthRoutes.js";
import { config } from "./config/env.js";
import { connectToDatabase } from "./config/db.js";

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

app.use((req, res) => {
    res.status(404).json({ error: "Not Found" });
});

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
