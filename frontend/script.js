// ==========================================
// FINTRACK - FRONTEND JAVASCRIPT
// ==========================================

// Backend API URL
const API_URL = "http://localhost:3000/transactions";

// ==========================================
// SELECT HTML ELEMENTS
// ==========================================

const addButton = document.querySelector("#mbutton");

const amountInput = document.querySelector("#amount");
const categoryInput = document.querySelector("#category");
const typeInput = document.querySelector("#type");
const dateInput = document.querySelector("#date");

const incomeCard = document.querySelector("#income");
const expenseCard = document.querySelector("#expense");
const balanceCard = document.querySelector("#balance");

const history = document.querySelector("#history");

// ==========================================
// VARIABLES
// ==========================================

let transactions = [];

let income = 0;
let expense = 0;
let balance = 0;

// ==========================================
// CHART
// ==========================================

const chartCanvas = document.querySelector("#expenseChart");

const myChart = new Chart(chartCanvas, {

    type: "pie",

    data: {

        labels: ["Income", "Expense"],

        datasets: [{

            data: [0, 0],

            backgroundColor: [
                "#2563EB",
                "#EF4444"
            ]

        }]

    },

    options: {

        responsive: true

    }

});

// ==========================================
// LOAD TRANSACTIONS FROM BACKEND
// ==========================================

async function loadTransactions() {

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {

            throw new Error(
                "Failed to load transactions"
            );

        }

        transactions = await response.json();

        console.log(
            "Transactions loaded:",
            transactions
        );

        updateCards();

        updateChart();

        displayTransactions();

    }

    catch (error) {

        console.error(
            "Error loading transactions:",
            error
        );

        alert(
            "Could not connect to backend. Make sure server.js is running."
        );

    }

}

// ==========================================
// UPDATE INCOME / EXPENSE / BALANCE
// ==========================================

function updateCards() {

    income = 0;

    expense = 0;

    // Calculate totals

    transactions.forEach(function(transaction) {

        if (transaction.type === "Income") {

            income += Number(transaction.amount);

        }

        else if (transaction.type === "Expense") {

            expense += Number(transaction.amount);

        }

    });

    // Calculate balance

    balance = income - expense;

    // Update HTML

    incomeCard.textContent =
        "₹" + income.toLocaleString("en-IN");

    expenseCard.textContent =
        "₹" + expense.toLocaleString("en-IN");

    balanceCard.textContent =
        "₹" + balance.toLocaleString("en-IN");

}

// ==========================================
// UPDATE CHART
// ==========================================

function updateChart() {

    myChart.data.datasets[0].data = [
        income,
        expense
    ];

    myChart.update();

}

// ==========================================
// DISPLAY TRANSACTIONS
// ==========================================

function displayTransactions() {

    history.innerHTML = "";

    // No transactions

    if (transactions.length === 0) {

        history.innerHTML = `

            <tr>

                <td colspan="5">

                    No transactions found

                </td>

            </tr>

        `;

        return;

    }

    // Display every transaction

    transactions.forEach(function(transaction) {

        const row = document.createElement("tr");

        row.innerHTML = `

            <td>
                ₹${Number(transaction.amount).toLocaleString("en-IN")}
            </td>

            <td>
                ${transaction.category}
            </td>

            <td>
                ${transaction.type}
            </td>

            <td>
                ${formatDate(transaction.date)}
            </td>

            <td>

                <button
                    class="edit-btn"
                    data-id="${transaction._id}">
                    Edit
                </button>

                <button
                    class="delete-btn"
                    data-id="${transaction._id}">
                    Delete
                </button>

            </td>

        `;

        history.appendChild(row);

    });

    // Add button events

    addActionEvents();

}

// ==========================================
// FORMAT DATE
// ==========================================

function formatDate(date) {

    if (!date) {

        return "";

    }

    return new Date(date).toLocaleDateString(
        "en-IN"
    );

}

// ==========================================
// ADD EDIT + DELETE EVENTS
// ==========================================

function addActionEvents() {

    // ======================================
    // DELETE BUTTONS
    // ======================================

    const deleteButtons =
        document.querySelectorAll(".delete-btn");

    deleteButtons.forEach(function(button) {

        button.addEventListener(
            "click",
            function() {

                const id =
                    button.dataset.id;

                deleteTransaction(id);

            }
        );

    });


    // ======================================
    // EDIT BUTTONS
    // ======================================

    const editButtons =
        document.querySelectorAll(".edit-btn");

    editButtons.forEach(function(button) {

        button.addEventListener(
            "click",
            function() {

                const id =
                    button.dataset.id;

                editTransaction(id);

            }
        );

    });

}

// ==========================================
// DELETE TRANSACTION
// ==========================================

async function deleteTransaction(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this transaction?"
    );

    if (!confirmDelete) {

        return;

    }

    try {

        const response = await fetch(

            `${API_URL}/${id}`,

            {

                method: "DELETE"

            }

        );

        const result =
            await response.json();

        if (!response.ok) {

            throw new Error(

                result.message ||
                "Delete failed"

            );

        }

        alert(
            "Transaction deleted successfully"
        );

        // Reload from MongoDB

        await loadTransactions();

    }

    catch (error) {

        console.error(
            "Error deleting transaction:",
            error
        );

        alert(
            "Could not delete transaction"
        );

    }

}

// ==========================================
// EDIT TRANSACTION
// ==========================================

async function editTransaction(id) {

    // Find transaction

    const transaction =
        transactions.find(
            function(item) {

                return item._id === id;

            }
        );

    if (!transaction) {

        alert(
            "Transaction not found"
        );

        return;

    }

    // ======================================
    // GET NEW AMOUNT
    // ======================================

    const amount = prompt(

        "Enter new amount:",

        transaction.amount

    );

    if (amount === null) {

        return;

    }

    if (
        amount.trim() === "" ||
        Number(amount) <= 0
    ) {

        alert(
            "Amount must be greater than 0"
        );

        return;

    }

    // ======================================
    // GET NEW CATEGORY
    // ======================================

    const category = prompt(

        "Enter new category:",

        transaction.category

    );

    if (category === null) {

        return;

    }

    if (category.trim() === "") {

        alert(
            "Category cannot be empty"
        );

        return;

    }

    // ======================================
    // GET NEW TYPE
    // ======================================

    const type = prompt(

        "Enter type (Income or Expense):",

        transaction.type

    );

    if (type === null) {

        return;

    }

    if (
        type !== "Income" &&
        type !== "Expense"
    ) {

        alert(
            "Type must be Income or Expense"
        );

        return;

    }

    // ======================================
    // GET NEW DATE
    // ======================================

    const date = prompt(

        "Enter date (YYYY-MM-DD):",

        transaction.date

    );

    if (date === null) {

        return;

    }

    if (date.trim() === "") {

        alert(
            "Date cannot be empty"
        );

        return;

    }

    // ======================================
    // UPDATED TRANSACTION
    // ======================================

    const updatedTransaction = {

        amount: Number(amount),

        category: category,

        type: type,

        date: date

    };

    // ======================================
    // SEND PUT REQUEST
    // ======================================

    try {

        const response = await fetch(

            `${API_URL}/${id}`,

            {

                method: "PUT",

                headers: {

                    "Content-Type":
                        "application/json"

                },

                body:
                    JSON.stringify(
                        updatedTransaction
                    )

            }

        );

        const result =
            await response.json();

        if (!response.ok) {

            throw new Error(

                result.message ||
                "Update failed"

            );

        }

        alert(
            "Transaction updated successfully"
        );

        // Reload data

        await loadTransactions();

    }

    catch (error) {

        console.error(
            "Error updating transaction:",
            error
        );

        alert(
            "Could not update transaction"
        );

    }

}

// ==========================================
// ADD TRANSACTION
// ==========================================

addButton.addEventListener(
    "click",
    async function(event) {

        event.preventDefault();

        // ==================================
        // GET FORM VALUES
        // ==================================

        const amount =
            amountInput.value.trim();

        const category =
            categoryInput.value;

        const type =
            typeInput.value;

        const date =
            dateInput.value;

        // ==================================
        // VALIDATION
        // ==================================

        if (

            amount === "" ||

            category === "" ||

            type === "" ||

            date === ""

        ) {

            alert(
                "Please fill all fields"
            );

            return;

        }

        if (Number(amount) <= 0) {

            alert(
                "Amount must be greater than 0"
            );

            return;

        }

        // ==================================
        // CREATE TRANSACTION OBJECT
        // ==================================

        const transaction = {

            amount:
                Number(amount),

            category:
                category,

            type:
                type,

            date:
                date

        };

        // ==================================
        // SEND POST REQUEST
        // ==================================

        try {

            const response = await fetch(

                API_URL,

                {

                    method: "POST",

                    headers: {

                        "Content-Type":
                            "application/json"

                    },

                    body:
                        JSON.stringify(
                            transaction
                        )

                }

            );

            const result =
                await response.json();

            if (!response.ok) {

                throw new Error(

                    result.message ||
                    "Transaction could not be added"

                );

            }

            console.log(
                "Transaction added:",
                result
            );

            alert(
                "Transaction added successfully"
            );

            // ==================================
            // CLEAR FORM
            // ==================================

            amountInput.value = "";

            categoryInput.value =
                "Food";

            typeInput.value =
                "Income";

            dateInput.value = "";

            // ==================================
            // RELOAD FROM MONGODB
            // ==================================

            await loadTransactions();

        }

        catch (error) {

            console.error(
                "Error adding transaction:",
                error
            );

            alert(
                "Could not add transaction. Check your backend."
            );

        }

    }
);

// ==========================================
// INITIAL LOAD
// ==========================================

loadTransactions();