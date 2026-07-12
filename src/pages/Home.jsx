import dayjs from 'dayjs';
import './home.css';
import totall from '../components/utils/Totall';
import {filterExpenses} from '../components/utils/filterExpenses';

function Home({ expense }) {

  // Today (exact match)
  const toDayExpense = expense.map(obj =>{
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
      <section className="container">
        <section className="expense-summary">
          <h2>Expense Summary</h2>
          <div className="summary-grid">
            <div className="summary-card summary-total">
              <span className="summary-label">Total</span>
              <span className="summary-amount">${Number(totall(toDayExpense)+totall(weeklyExpense)+totall(monthlyExpense)+totall(yearlyExpense)).toFixed(2)}</span>
            </div>
            <div className="summary-card summary-daily">
              <span className="summary-label">Daily</span>
              <span className="summary-amount">${totall(toDayExpense).toFixed(2)}</span>
            </div>
            <div className="summary-card summary-weekly">
              <span className="summary-label">Weekly</span>
              <span className="summary-amount">${totall(weeklyExpense).toFixed(2)}</span>
            </div>
            <div className="summary-card summary-monthly">
              <span className="summary-label">Monthly</span>
              <span className="summary-amount">${totall(monthlyExpense).toFixed(2)}</span>
            </div>
            <div className="summary-card summary-yearly">
              <span className="summary-label">Yearly</span>
              <span className="summary-amount">${totall(yearlyExpense).toFixed(2)}</span>
            </div>
          </div>
        </section>
      </section>
  </div>
  );
}
export default Home;