import dayjs from 'dayjs';
import totall from '../components/utils/Totall';
import './expenselist.css';
import { filterExpenses } from '../components/utils/filterExpenses';



const ExpenseList = ({ expense, setExpense }) => {

   const deleteExpense = (obj) => {
  let expenses = JSON.parse(localStorage.getItem("expense")) || [];

 expenses = expenses.map(category => {
//   console.log("category:", category.name);
  const filteredItems = category.items.filter(item => {
    // console.log("Comparing:", item.id, "with", obj.id);
    return String(item.id) !== String(obj.id);
  });
//   console.log("Before:", category.items);
//   console.log("After:", filteredItems);
  return { ...category, items: filteredItems };
});

  localStorage.setItem("expense", JSON.stringify(expenses));
  setExpense(expenses); // update state
};



    function playExpensesInUI(expenses) {

        return expenses.map((obj) => {
            return obj.map((item) => {
                return (
                    <li key={item.id}>
                        <div className="expense-item">
                            <span className="expense-category">{item.category}</span>
                            <span className="expense-name">{item.name}</span>
                            <span className="expense-amount">${item.amount}</span>
                            <span className="expense-date">{item.expenseDate}</span>
                            <button onClick={() => deleteExpense({ id: item.id })} className="delete-btn">
                               <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                   <path d="M3 6h18"></path>
                                   <path d="M19 6v13c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                                   <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                               </svg>
                               Delete
                           </button>
                        </div>
                    </li>
                );
            });
        });
    }

    function expenseSection(expenseArray, expenseName) {
        const total = totall(expenseArray);
        return expenseArray.length > 0 && (
            <section className="daily-expenses">
                <h3>{expenseName} _ total: ${total.toFixed(2)}</h3>
                <ul>
                    {playExpensesInUI(expenseArray)}
                </ul>
            </section>
        );
    }

    // Today (exact match)
    const toDayExpense = expense.map(obj => {
        const filtered = obj.items.filter(index =>
            dayjs().isSame(dayjs(index.expenseDate, 'D MMMM YYYY'), 'day')
        );
        return filtered.length > 0 ? filtered : null;
    }).filter(result => result !== null); // remove nulls

    // Weekly (last 7 days, excluding today)
    const weeklyExpense = filterExpenses(0, 7, expense);

    // Monthly (between 8 and 30 days ago)
    const monthlyExpense = filterExpenses(7, 30, expense);

    // Yearly (between 31 and 365 days ago)
    const yearlyExpense = filterExpenses(30, 365, expense);


    return (
        <div className="home">
            <section className="Expense-summary">
                <h2>Expense Summary</h2>
                <div className="summary">
                    <div className="summary-card">
                        <span className="summary-label">Total</span>
                        <span className="summary-amount">${Number(totall(toDayExpense) + totall(weeklyExpense) + totall(monthlyExpense) + totall(yearlyExpense)).toFixed(2)}</span>
                    </div>
                </div>
            </section>
            <br />
            <section className="container">
                <section className="total-expenses">
                    {
                        expenseSection(toDayExpense, 'Daily Expenses')
                    }
                    {
                        expenseSection(weeklyExpense, 'Weekly Expenses')
                    }
                    {
                        expenseSection(monthlyExpense, 'Monthly Expenses')
                    }
                    {
                        expenseSection(yearlyExpense, 'Yearly Expenses')
                    }
                    <br /><br />
                </section>
            </section>
        </div>
    );
}
export default ExpenseList;