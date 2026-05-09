import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { getExpensesByMonthYear } from "@/src/storage/expenseStorage";
import { formattedPrice } from "@/src/utils/currency.util";
import {
  getCurrentMonth,
  getCurrentYear,
  getMonthsForDropdown,
  getYearsForDropdown,
} from "@/src/utils/date-time.util";
import { useEffect, useState } from "react";
import { Dropdown } from "react-native-element-dropdown";
import { COLORS } from "../src/theme/colors";
import { SPACING } from "../src/theme/spacing";

export default function Home() {
  const monthDropdownData = getMonthsForDropdown();
  const yearDropdownData = getYearsForDropdown();

  const [currentMonth, setCurrentMonth] = useState(getCurrentMonth());
  const [currentYear, setCurrentYear] = useState(getCurrentYear());
  const [totalExpense, setTotalExpense] = useState<any>();
  const [totalMandatoryExpense, setTotalMandatoryExpense] = useState<any>();
  const [totalNonMandatoryExpense, setTotalNonMandatoryExpense] =
    useState<any>();
  const [isMonthFocus, setIsMonthFocus] = useState<boolean>(false);
  const [isYearFocus, setIsYearFocus] = useState<boolean>(false);

  const totalExpenseFn = async () => {
    const expenses = await getExpensesByMonthYear(currentMonth, currentYear);
    setTotalExpense(
      formattedPrice(
        expenses.reduce((sum, expense) => sum + Number(expense.amount) || 0, 0),
      ),
    );
  };

  const totalMandatoryExpenseFn = async () => {
    const expenses = await getExpensesByMonthYear(currentMonth, currentYear);
    const mandatoryExpenses = expenses.filter(
      (expense) => expense.type.toLowerCase() === "mandatory",
    );
    const totalMandatory = mandatoryExpenses.reduce(
      (sum, expense) => sum + Number(expense.amount) || 0,
      0,
    );

    setTotalMandatoryExpense(formattedPrice(totalMandatory));
  };

  const totalNonMandatoryExpenseFn = async () => {
    const expenses = await getExpensesByMonthYear(currentMonth, currentYear);
    const notMandatoryExpenses = expenses.filter(
      (expense) => expense.type === "NON_MANDATORY",
    );
    setTotalNonMandatoryExpense(
      formattedPrice(
        notMandatoryExpenses.reduce(
          (sum, expense) => sum + Number(expense.amount) || 0,
          0,
        ),
      ),
    );
  };

  useEffect(() => {
    totalExpenseFn();
    totalMandatoryExpenseFn();
    totalNonMandatoryExpenseFn();
  }, [currentMonth, currentYear]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hello, Saravana 👋</Text>
      <Text style={styles.subtitle}>Track your expenses smarter</Text>

      <View style={styles.currentMonthContainer}>
        <Dropdown
          style={[
            styles.dropdown,
            isMonthFocus && { borderColor: COLORS.primary },
          ]}
          containerStyle={styles.dropdownContainer}
          placeholderStyle={styles.placeholderStyle}
          selectedTextStyle={styles.selectedTextStyle}
          data={monthDropdownData}
          maxHeight={300}
          labelField="label"
          valueField="value"
          placeholder="Select Month"
          value={currentMonth}
          onFocus={() => setIsMonthFocus(true)}
          onBlur={() => setIsMonthFocus(false)}
          onChange={(item) => {
            setCurrentMonth(item.value);
            setIsMonthFocus(false);
          }}
        />

        <Dropdown
          style={[
            styles.dropdown,
            isYearFocus && { borderColor: COLORS.primary },
          ]}
          containerStyle={styles.dropdownContainer}
          placeholderStyle={styles.placeholderStyle}
          selectedTextStyle={styles.selectedTextStyle}
          data={yearDropdownData}
          maxHeight={300}
          labelField="label"
          valueField="value"
          placeholder="Select Year"
          value={currentYear}
          onFocus={() => setIsYearFocus(true)}
          onBlur={() => setIsYearFocus(false)}
          onChange={(item) => {
            setCurrentYear(item.value);
            setIsYearFocus(false);
          }}
        />
      </View>

      <View style={styles.totalExpenseContainer}>
        <Text style={styles.totalExpenseTitle}>Total expense</Text>
        <Text style={styles.totalExpense}>{totalExpense || "--"}</Text>
      </View>

      <View
        style={{
          flexDirection: "row",
          gap: SPACING.sm,
          marginBottom: SPACING.md,
        }}
      >
        <View style={styles.totalMandatoryExpenseContainer}>
          <Text style={styles.totalMandatoryTitle}>Mandatory</Text>
          <Text style={styles.totalMandatoryExpense}>
            {totalMandatoryExpense || "--"}
          </Text>
        </View>

        <View style={styles.totalNonMandatoryExpenseContainer}>
          <Text style={styles.totalNonMandatoryTitle}>Not Mandatory</Text>
          <Text style={styles.totalNonMandatoryExpense}>
            {totalNonMandatoryExpense || "--"}
          </Text>
        </View>
      </View>

      <View style={styles.buttonContainer}>
        <Text style={styles.subtitle}>Quick Actions</Text>

        <View style={styles.flexRow}>
          <TouchableOpacity
            style={[styles.button, styles.width50, styles.primaryBtn]}
            onPress={() => router.push("/add-expense")}
          >
            <Text style={styles.buttonText}>Add Expense</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.width50, styles.secondaryBtn]}
            onPress={() => router.push("/expenses")}
          >
            <Text style={styles.buttonText}>View Expenses</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flexRow: {
    flexDirection: "row",
    gap: SPACING.sm,
    display: "flex",
  },
  flexCol: {
    flexDirection: "column",
    gap: SPACING.sm,
    display: "flex",
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    padding: SPACING.lg,
    paddingTop: SPACING.xxl,
    justifyContent: "flex-start",
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    textAlign: "left",
    marginBottom: SPACING.xs,
  },
  subtitle: {
    fontSize: 18,
    color: COLORS.text,
    fontWeight: "500",
    textAlign: "left",
    marginBottom: SPACING.xs,
  },
  currentMonthContainer: {
    flexDirection: "row",
    gap: SPACING.sm,
    marginBottom: SPACING.md,
    marginTop: SPACING.md,
    display: "flex",
  },
  buttonContainer: {
    gap: SPACING.md,
    display: "flex",
    flexDirection: "column",
    width: "100%",
  },
  width50: {
    width: "50%",
  },
  button: {
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.sm,
    borderRadius: 8,
    alignItems: "center",
  },
  dropdown: {
    height: 40,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    backgroundColor: COLORS.transparent,
    width: "50%",
    borderColor: COLORS.border,
  },
  dropdownContainer: {
    borderRadius: 10,
    borderColor: COLORS.border,
  },
  totalMandatoryExpenseContainer: {
    backgroundColor: COLORS.transparent,
    color: COLORS.warning,
    padding: SPACING.md,
    borderColor: COLORS.warning100,
    borderWidth: 1,
    borderRadius: 10,
    width: "50%",
  },
  totalMandatoryTitle: {
    color: COLORS.warning,
    fontSize: 14,
    marginBottom: 4,
    fontWeight: "500",
  },
  totalMandatoryExpense: {
    color: COLORS.black,
    fontSize: 20,
    fontWeight: "600",
  },
  totalNonMandatoryExpenseContainer: {
    backgroundColor: COLORS.transparent,
    color: COLORS.secondary,
    padding: SPACING.md,
    borderColor: COLORS.secondary100,
    borderWidth: 1,
    borderRadius: 10,
    width: "50%",
  },
  totalNonMandatoryTitle: {
    color: COLORS.secondary,
    fontSize: 14,
    marginBottom: 4,
    fontWeight: "500",
  },
  totalNonMandatoryExpense: {
    color: COLORS.black,
    fontSize: 20,
    fontWeight: "600",
  },
  totalExpenseContainer: {
    backgroundColor: COLORS.primary,
    color: COLORS.white,
    padding: SPACING.md,
    borderRadius: 10,
    marginBottom: SPACING.md,
  },
  totalExpenseTitle: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: "600",
  },
  totalExpense: {
    color: COLORS.white,
    fontSize: 24,
    fontWeight: "700",
  },
  errorText: {
    color: "red",
    fontSize: 12,
    marginTop: 4,
  },

  placeholderStyle: {
    fontSize: 14,
    color: COLORS.text,
  },

  selectedTextStyle: {
    fontSize: 14,
    color: COLORS.text,
  },
  primaryBtn: {
    backgroundColor: COLORS.primary,
  },
  secondaryBtn: {
    backgroundColor: COLORS.secondary,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
