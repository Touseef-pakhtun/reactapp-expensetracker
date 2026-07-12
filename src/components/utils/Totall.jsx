

function totall(expense) {
    const expenseArray = expense.flat();
    return expenseArray.reduce((sum, item) => sum + Number(item.amount), 0);
}


export default totall;