
import dayjs from 'dayjs';

export function filterExpenses(daysStart, daysEnd, expense) {
    return expense.map(obj => {
        const filtered = obj.items.filter(index => {
            const expenseDate = dayjs(index.expenseDate, 'D MMMM YYYY').startOf('day');
            const today = dayjs().startOf('day');
            const start = today.subtract(daysStart, 'day');
            const end = today.subtract(daysEnd, 'day');
            return expenseDate.isAfter(end) && expenseDate.isBefore(start);
        })
        return filtered.length > 0 ? filtered : null;
    }).filter(result => result !== null); // remove nulls
};