import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "EXPENSES";

export const saveExpense = async (expense) => {
  try {
    const existing = await AsyncStorage.getItem(KEY);
    const expenses = existing ? JSON.parse(existing) : [];

    expenses.unshift(expense); // latest first

    await AsyncStorage.setItem(KEY, JSON.stringify(expenses));
  } catch (error) {
    console.log("Error saving expense:", error);
  }
};

export const updateExpensefn = async (updatedExpense) => {
  try {
    const existing = await AsyncStorage.getItem(KEY);
    const expenses = existing ? JSON.parse(existing) : [];
    const index = expenses.findIndex((e) => e.id === updatedExpense.id);

    if (index !== -1) {
      expenses[index] = {
        ...expenses[index],
        ...updatedExpense,
      };
      await AsyncStorage.setItem(KEY, JSON.stringify(expenses));
    } else {
      console.log(`Expense with id ${updatedExpense.id} not found for update.`);
    }
  } catch (error) {
    console.log("Error updating expense:", error);
  }
};

export const getExpenses = async () => {
  try {
    const data = await AsyncStorage.getItem(KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.log("Error fetching expenses:", error);
    return [];
  }
};

export const getExpensesByMonthYear = async (month, year, limit?: number) => {
  try {
    const expenses = await getExpenses();
    let filteredExpenses = expenses.filter((expense) => {
      if (
        typeof expense?.month === "string" &&
        typeof expense?.year === "number"
      ) {
        return (
          expense.month.toLowerCase() == month.toLowerCase() &&
          expense.year == year
        );
      }
      return false;
    });
    if (limit !== undefined) {
      filteredExpenses = filteredExpenses.slice(0, limit);
    }
    return filteredExpenses;
  } catch (error) {
    console.log("Error fetching expenses by month and year:", error);
    return [];
  }
};

export const getExpenseById = async (id) => {
  try {
    const expenses = await getExpenses();
    return expenses.find((expense) => expense.id === id);
  } catch (error) {
    console.log("Error fetching expense by id:", error);
    return null;
  }
};

export const deleteExpenseById = async (id) => {
  try {
    const expenses = await getExpenses();
    const updatedExpenses = expenses.filter((expense) => expense.id !== id);
    await AsyncStorage.setItem(KEY, JSON.stringify(updatedExpenses));
  } catch (error) {
    console.log("Error deleting expense:", error);
  }
};
