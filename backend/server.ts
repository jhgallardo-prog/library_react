import express from "express";
import cors from "cors";

import bookRoutes from "./routes/bookRoutes";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).json({
        message: "Library Book Catalog API is running!"
    });
});

app.use("/api/books", bookRoutes);

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
