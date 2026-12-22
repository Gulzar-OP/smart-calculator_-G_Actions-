import express from "express";
import cors from "cors";

import {
    add,
    subtract,
    multiply,
    divide
} from "./calculator.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "Calculator API is running"
    });
});

app.post("/api/calculate", (req, res) => {

    const { a, b, operation } = req.body;

    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        return res.status(400).json({
            message: "Valid numbers are required"
        });
    }

    try {
        let result;

        switch (operation) {

            case "add":
                result = add(a, b);
                break;

            case "subtract":
                result = subtract(a, b);
                break;

            case "multiply":
                result = multiply(a, b);
                break;

            case "divide":
                result = divide(a, b);
                break;

            default:
                return res.status(400).json({
                    message: "Invalid operation"
                });
        }

        res.json({ result });

    } catch (error) {

        res.status(400).json({
            message: error.message
        });
    }
});

const PORT = process.env.PORT || 2000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});