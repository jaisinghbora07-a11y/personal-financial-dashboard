const dns = require("dns");

dns.setServers([
    "8.8.8.8",
    "1.1.1.1"
]);

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

require("dotenv").config({
    path: "../.env"
});

const Transaction = require("./models/Transaction");

const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI)
    .then(() => {
        console.log("✅ MongoDB Connected Successfully");
    })
    .catch((error) => {
        console.log("❌ MongoDB Connection Error:");
        console.log(error.message);
    });

app.get("/", (req, res) => {
    res.send("🚀 FinTrack Backend Running");
});

app.get("/transactions", async (req, res) => {
    try {
        const transactions = await Transaction.find();
        res.json(transactions);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

app.get("/transactions/:id", async (req, res) => {
    try {
        const transaction = await Transaction.findById(req.params.id);

        if (!transaction) {
            return res.status(404).json({
                message: "Transaction not found"
            });
        }

        res.json(transaction);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

app.post("/transactions", async (req, res) => {
    try {
        const transaction = new Transaction({
            amount: req.body.amount,
            category: req.body.category,
            type: req.body.type,
            date: req.body.date
        });

        const savedTransaction = await transaction.save();

        res.status(201).json(savedTransaction);

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

app.put("/transactions/:id", async (req, res) => {
    try {
        const updatedTransaction =
            await Transaction.findByIdAndUpdate(
                req.params.id,
                {
                    amount: req.body.amount,
                    category: req.body.category,
                    type: req.body.type,
                    date: req.body.date
                },
                {
                    new: true,
                    runValidators: true
                }
            );

        if (!updatedTransaction) {
            return res.status(404).json({
                message: "Transaction not found"
            });
        }

        res.json(updatedTransaction);

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

app.delete("/transactions/:id", async (req, res) => {
    try {
        const deletedTransaction =
            await Transaction.findByIdAndDelete(req.params.id);

        if (!deletedTransaction) {
            return res.status(404).json({
                message: "Transaction not found"
            });
        }

        res.json({
            message: "Transaction deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});