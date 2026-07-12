
import dayjs from 'dayjs';
import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import './add.css';

const Add = ({ setExpense }) => {
    const [itemId, setItemId] = useState('');
    const setData = (e) => {

        e.preventDefault();
        const date = document.getElementById('date').value;
        
        const newExpense = {
            id: uuidv4(), // ✅ unique ID
            category: document.getElementById('expense-category').value,
            name: document.getElementById('expense-name').value,
            amount: document.getElementById('expense-amount').value,
            expenseDate: dayjs(date).format('D MMMM YYYY')
        };

        let categorySelect = document.getElementById('expense-category');
            let nameInput = document.getElementById('expense-name');
            let amountInput = document.getElementById('expense-amount');
            let dateInput = document.getElementById('date');

            categorySelect.value = '';
            nameInput.value = '';
            amountInput.value = '';
            dateInput.value = '';

        setExpense((prev) => {
            let exists = prev.some((obj) => obj.name === itemId);

            if (exists) {
                const updated = prev.map((obj) =>
                    obj.name === itemId
                        ? { ...obj, items: [...obj.items, newExpense] }
                        : obj
                );
                return updated;
            } else {
                const updated = [
                    ...prev,
                    { name: itemId, items: [newExpense] }
                ];

                exists = true; // ✅ allowed with let
                // console.log("After adding new:", exists);
                return updated;
            }
    });
        
    }

    return (
        <div className="add-expense-container">
            <div className="add-expense-card">
                <h1>Add Expense</h1>
                <section className="add-expense-form">
                    <form onSubmit={setData}>
                        <label htmlFor="expense-category">Expense Category:</label>
                        <select id="expense-category" onChange={(e) => setItemId(e.target.value)} required>
                            <option value="">Select a category</option>
                            <option value="food">Food & Groceries</option>
                            <option value="transport">Transportation</option>
                            <option value="Housing">Housing</option>
                            <option value="Health">Health</option>
                            <option value="Education">Education</option>
                            <option value="Entertainment">Entertainment</option>
                            <option value="Shopping">Shopping</option>
                            <option value="Bills">Bills</option>
                            <option value="Travel">Travel</option>
                            <option value="Miscellaneous">Miscellaneous</option>
                        </select>
                        <label htmlFor="expense-name">Expense Name:</label>
                        <input type="text" id="expense-name" required />
                        <label htmlFor="expense-amount">Expense Amount:</label>
                        <input type="number" id="expense-amount" required />
                        <label htmlFor="expense-date">Expense Date:</label>
                        <input type="date" id="date" required />
                        <button type="submit">Add Expense</button>
                    </form>
                    <br /><br /><br /><br />
                </section>
            </div>
        </div>
    )
}

export default Add
