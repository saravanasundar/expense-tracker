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

export const getExpenses = async () => {
  try {
    const data = await AsyncStorage.getItem(KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.log("Error fetching expenses:", error);
    return [];
  }
};

export const getExpensesByMonthYear = async (month, year) => {
  try {
    const expenses = await getExpenses();
    return expenses.filter((expense) => {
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
  } catch (error) {
    console.log("Error fetching expenses by month and year:", error);
    return [];
  }
};
