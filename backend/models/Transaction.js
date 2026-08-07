const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema(
    {
        amount: {
            type: Number,
            required: [true, "Amount is required"],
            min: [0.01, "Amount must be greater than 0"]
        },

        category: {
            type: String,
            required: [true, "Category is required"],
            trim: true
        },

        type: {
            type: String,
            required: [true, "Transaction type is required"],
            enum: {
                values: ["Income", "Expense"],
                message: "Type must be Income or Expense"
            }
        },

        date: {
            type: Date,
            required: [true, "Date is required"]
        }
    },

    {
        timestamps: true
    }
);

module.exports = mongoose.model(
    "Transaction",
    transactionSchema
);