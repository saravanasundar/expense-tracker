import { router } from "expo-router";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { getExpensesByMonthYear } from "@/src/storage/expenseStorage";
import { formattedPrice } from "@/src/utils/currency.util";
import {
  getCurrentMonth,
  getCurrentYear,
  getMonthsForDropdown,
  getYearsForDropdown,
} from "@/src/utils/date-time.util";
import { FontAwesome } from "@expo/vector-icons";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useEffect, useState } from "react";
import { Dropdown } from "react-native-element-dropdown";
import { COLORS } from "../src/theme/colors";
import { commonStyles } from "../src/theme/commonStyles";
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
  const [expenses, setExpenses] = useState([]);

  const totalExpenseFn = async () => {
    const expenses = await getExpensesByMonthYear(currentMonth, currentYear);
    setTotalExpense(
      formattedPrice(
        expenses.reduce((sum, expense) => sum + Number(expense.amount) || 0, 0),
      ),
    );
  };

  const loadExpenses = async () => {
    const data = await getExpensesByMonthYear(currentMonth, currentYear, 10);
    setExpenses(data);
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
    loadExpenses();
  }, []);

  useEffect(() => {
    totalExpenseFn();
    totalMandatoryExpenseFn();
    totalNonMandatoryExpenseFn();
    loadExpenses();
  }, [currentMonth, currentYear]);

  useFocusEffect(
    useCallback(() => {
      totalExpenseFn();
      totalMandatoryExpenseFn();
      totalNonMandatoryExpenseFn();
      loadExpenses();
    }, [currentMonth, currentYear]),
  );

  const renderItem = ({ item }: { item: any }) => (
    <View style={styles.card}>
      <View>
        <Text style={styles.expense}>{item.expense}</Text>
      </View>
      <Text style={styles.amount}>₹ {item.amount}</Text>
      <View
        style={[
          styles.expenseType,
          {
            backgroundColor:
              item.type === "MANDATORY"
                ? COLORS.secondary300
                : COLORS.warning300,
          },
        ]}
      ></View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hello, Saravana 👋</Text>
      <Text style={styles.subtitle}>Track your expenses smarter</Text>

      <View style={styles.filterContainer}>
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

      <View style={styles.expenseSummaryContainer}>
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
        <Text style={[styles.subtitle, commonStyles.m0]}>Quick Actions</Text>

        <View style={styles.flexRow}>
          <TouchableOpacity
            style={[
              styles.button,
              commonStyles.flex1,
              styles.primaryBtn,
              commonStyles.flexRow,
              commonStyles.justifyCenter,
              commonStyles.gapSm,
            ]}
            onPress={() => router.push("/add-expense")}
          >
            <FontAwesome
              name="plus"
              size={16}
              style={[
                commonStyles.buttonIcon,
                commonStyles.colorWhite,
                commonStyles.mt1,
              ]}
            />
            <Text style={styles.buttonText}>Add Expense</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.button,
              commonStyles.flex1,
              styles.secondaryBtn,
              commonStyles.flexRow,
              commonStyles.justifyCenter,
              commonStyles.gapSm,
            ]}
            onPress={() => router.push("/expenses")}
          >
            <FontAwesome
              name="list"
              size={16}
              style={[
                commonStyles.buttonIcon,
                commonStyles.colorWhite,
                commonStyles.mt1,
              ]}
            />
            <Text style={styles.buttonText}>View Expenses</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.recentExpensesContainer}>
        <Text style={[styles.subtitle, commonStyles.m0]}>Recent Expenses</Text>

        <TouchableOpacity
          style={styles.linkButton}
          onPress={() => router.push("/expenses")}
        >
          <Text style={styles.linkText}>View All</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={expenses}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={<Text style={styles.noExpenses}>No expenses</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  flexRow: {
    ...commonStyles.flexRow,
    gap: SPACING.sm,
  },
  flexCol: {
    flexDirection: "column",
    gap: SPACING.sm,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    ...commonStyles.px6,
    ...commonStyles.pt10,
    justifyContent: "flex-start",
  },
  title: {
    ...commonStyles.heading4,
    textAlign: "left",
    ...commonStyles.mb1,
  },
  subtitle: {
    fontSize: 18,
    color: COLORS.text,
    fontWeight: "500",
    textAlign: "left",
    ...commonStyles.mb1,
  },
  filterContainer: {
    ...commonStyles.flexRow,
    ...commonStyles.mb4,
    ...commonStyles.mt4,
  },
  buttonContainer: {
    gap: SPACING.xs,
    flexDirection: "column",
    width: "100%",
  },
  expenseSummaryContainer: {
    ...commonStyles.flexRow,
    width: "100%",
    ...commonStyles.mb4,
  },
  width50: {
    width: "50%",
  },
  button: {
    ...commonStyles.py4,
    ...commonStyles.px2,
    borderRadius: 8,
    alignItems: "center",
    gap: SPACING.xs,
  },
  dropdown: {
    height: 40,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    backgroundColor: COLORS.transparent,
    flex: 1,
    borderColor: COLORS.border,
  },
  dropdownContainer: {
    borderRadius: 10,
    borderColor: COLORS.border,
  },
  totalMandatoryExpenseContainer: {
    backgroundColor: COLORS.secondary50,
    ...commonStyles.p4,
    borderColor: COLORS.secondary100,
    borderWidth: 1,
    borderRadius: 10,
    flex: 1,
  },
  totalMandatoryTitle: {
    color: COLORS.secondary,
    fontSize: 14,
    ...commonStyles.mb1,
    fontWeight: "500",
  },
  totalMandatoryExpense: {
    color: COLORS.black,
    fontSize: 20,
    fontWeight: "600",
  },
  totalNonMandatoryExpenseContainer: {
    backgroundColor: COLORS.warning50,
    ...commonStyles.p4,
    borderColor: COLORS.warning100,
    borderWidth: 1,
    borderRadius: 10,
    flex: 1,
  },
  totalNonMandatoryTitle: {
    color: COLORS.warning,
    fontSize: 14,
    ...commonStyles.mb1,
    fontWeight: "500",
  },
  totalNonMandatoryExpense: {
    color: COLORS.black,
    fontSize: 20,
    fontWeight: "600",
  },
  totalExpenseContainer: {
    backgroundColor: COLORS.primary,
    ...commonStyles.p4,
    borderRadius: 10,
    ...commonStyles.mb4,
    width: "100%",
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
  placeholderStyle: {
    ...commonStyles.dropdownPlaceholder,
  },
  selectedTextStyle: {
    ...commonStyles.dropdownSelected,
  },
  primaryBtn: {
    backgroundColor: COLORS.primary,
  },
  secondaryBtn: {
    backgroundColor: COLORS.secondary,
  },
  buttonText: {
    ...commonStyles.buttonText,
  },
  recentExpensesContainer: {
    marginTop: SPACING.md,
    borderBottomColor: COLORS.border,
    borderBottomWidth: 1,
    paddingBottom: SPACING.xs,
    display: "flex",
    alignContent: "flex-end",
    justifyContent: "space-between",
    width: "100%",
    flexDirection: "row",
  },
  linkText: {
    color: COLORS.success,
    fontSize: 12,
    fontWeight: "500",
  },
  linkButton: {
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "center",
    padding: 0,
  },
  noExpenses: {
    textAlign: "center",
    color: COLORS.textSecondary,
    marginTop: 20,
    fontSize: 14,
  },
  card: {
    // ...commonStyles.cardPadded,
    ...commonStyles.flexBetween,
    borderWidth: 0,
    borderColor: "transparent",
    borderRadius: 0,
    gap: SPACING.sm,
    padding: SPACING.sm,
    boxShadow: "none",
    backgroundColor: COLORS.white,
  },
  expense: {
    fontWeight: "600",
    fontSize: 14,
    color: COLORS.text,
  },
  expenseType: {
    borderRadius: "50%",
    fontWeight: "700",
    width: 6,
    height: 6,
  },
  amount: {
    fontWeight: "600",
    fontSize: 14,
    color: COLORS.black,
    marginLeft: "auto",
  },
});
