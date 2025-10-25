// API Base URL
const API_URL = 'http://localhost:3000/api';

// DOM Elements
const expenseForm = document.getElementById('expenseForm');
const expensesList = document.getElementById('expensesList');
const statistics = document.getElementById('statistics');
const totalAmount = document.getElementById('totalAmount');

// Set today's date as default
document.getElementById('date').valueAsDate = new Date();

// Load expenses on page load
document.addEventListener('DOMContentLoaded', () => {
    loadExpenses();
    loadStatistics();
    loadTotal();
});

// Form submission
expenseForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const expense = {
        description: document.getElementById('description').value,
        amount: parseFloat(document.getElementById('amount').value),
        category: document.getElementById('category').value,
        date: document.getElementById('date').value
    };

    try {
        const response = await fetch(`${API_URL}/expenses`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(expense)
        });

        if (response.ok) {
            expenseForm.reset();
            document.getElementById('date').valueAsDate = new Date();
            loadExpenses();
            loadStatistics();
            loadTotal();
        }
    } catch (error) {
        console.error('Error adding expense:', error);
        alert('Failed to add expense');
    }
});

// Load all expenses
async function loadExpenses() {
    try {
        const response = await fetch(`${API_URL}/expenses`);
        const expenses = await response.json();
        
        if (expenses.length === 0) {
            expensesList.innerHTML = '<p class="no-expenses">No expenses recorded yet. Start adding your expenses!</p>';
            return;
        }

        expensesList.innerHTML = expenses.map(expense => `
            <div class="expense-item">
                <div class="expense-info">
                    <div class="expense-description">${expense.description}</div>
                    <div class="expense-meta">
                        <span class="category-badge category-${expense.category}">${expense.category}</span>
                        <span>${new Date(expense.date).toLocaleDateString()}</span>
                    </div>
                </div>
                <div class="amount-display">$${parseFloat(expense.amount).toFixed(2)}</div>
                <div class="expense-actions">
                    <button class="btn-edit" onclick="editExpense(${expense.id})">Edit</button>
                    <button class="btn-delete" onclick="deleteExpense(${expense.id})">Delete</button>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading expenses:', error);
    }
}

// Load statistics by category
async function loadStatistics() {
    try {
        const response = await fetch(`${API_URL}/statistics`);
        const stats = await response.json();
        
        if (stats.length === 0) {
            statistics.innerHTML = '<p class="no-expenses">No statistics available</p>';
            return;
        }

        statistics.innerHTML = stats.map(stat => `
            <div class="stat-item">
                <div class="category">${stat.category}</div>
                <div class="amount">$${parseFloat(stat.total).toFixed(2)}</div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading statistics:', error);
    }
}

// Load total expenses
async function loadTotal() {
    try {
        const response = await fetch(`${API_URL}/total`);
        const data = await response.json();
        totalAmount.textContent = `$${parseFloat(data.total || 0).toFixed(2)}`;
    } catch (error) {
        console.error('Error loading total:', error);
    }
}

// Delete expense
async function deleteExpense(id) {
    if (!confirm('Are you sure you want to delete this expense?')) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/expenses/${id}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            loadExpenses();
            loadStatistics();
            loadTotal();
        }
    } catch (error) {
        console.error('Error deleting expense:', error);
        alert('Failed to delete expense');
    }
}

// Edit expense
async function editExpense(id) {
    // Fetch current expense data
    const response = await fetch(`${API_URL}/expenses`);
    const expenses = await response.json();
    const expense = expenses.find(e => e.id === id);

    if (!expense) return;

    // Populate form with expense data
    document.getElementById('description').value = expense.description;
    document.getElementById('amount').value = expense.amount;
    document.getElementById('category').value = expense.category;
    document.getElementById('date').value = expense.date;

    // Change form to update mode
    const submitButton = expenseForm.querySelector('button[type="submit"]');
    submitButton.textContent = 'Update Expense';
    submitButton.classList.remove('btn-add');
    submitButton.classList.add('btn-update');
    submitButton.style.background = 'linear-gradient(135deg, #4ecdc4 0%, #44a08d 100%)';

    // Remove old event listeners
    const newForm = expenseForm.cloneNode(true);
    expenseForm.parentNode.replaceChild(newForm, expenseForm);

    // Add update event listener
    document.getElementById('expenseForm').addEventListener('submit', async (e) => {
        e.preventDefault();

        const updatedExpense = {
            description: document.getElementById('description').value,
            amount: parseFloat(document.getElementById('amount').value),
            category: document.getElementById('category').value,
            date: document.getElementById('date').value
        };

        try {
            const response = await fetch(`${API_URL}/expenses/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(updatedExpense)
            });

            if (response.ok) {
                document.getElementById('expenseForm').reset();
                submitButton.textContent = 'Add Expense';
                submitButton.classList.remove('btn-update');
                submitButton.classList.add('btn-add');
                submitButton.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
                document.getElementById('date').valueAsDate = new Date();
                loadExpenses();
                loadStatistics();
                loadTotal();
            }
        } catch (error) {
            console.error('Error updating expense:', error);
            alert('Failed to update expense');
        }
    });
}

// Make functions global
window.deleteExpense = deleteExpense;
window.editExpense = editExpense;
