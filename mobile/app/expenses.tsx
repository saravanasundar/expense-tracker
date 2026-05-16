import { expenseType } from "@/src/constants/expenses";
import { formattedPrice } from "@/src/utils/currency.util";
import {
  getCurrentMonth,
  getCurrentYear,
  getMonthsForDropdown,
  getYearsForDropdown,
} from "@/src/utils/date-time.util";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { format } from "date-fns";
import { useCallback, useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Dropdown } from "react-native-element-dropdown";
import {
  deleteExpenseById,
  getExpensesByMonthYear,
} from "../src/storage/expenseStorage";
import { COLORS } from "../src/theme/colors";
import { commonStyles } from "../src/theme/commonStyles";
export default function ExpenseList() {
  const [expenses, setExpenses] = useState([]);
  const [isMonthFocus, setIsMonthFocus] = useState<boolean>(false);
  const [isYearFocus, setIsYearFocus] = useState<boolean>(false);
  const [currentMonth, setCurrentMonth] = useState(getCurrentMonth());
  const [currentYear, setCurrentYear] = useState(getCurrentYear());
  const [totalExpense, setTotalExpense] = useState<any>();

  const navigation = useNavigation();

  const totalExpenseFn = async () => {
    const expenses = await getExpensesByMonthYear(currentMonth, currentYear);
    setTotalExpense(
      formattedPrice(
        expenses.reduce((sum, expense) => sum + Number(expense.amount) || 0, 0),
      ),
    );
  };

  const monthDropdownData = getMonthsForDropdown();
  const yearDropdownData = getYearsForDropdown();

  const loadExpenses = async () => {
    const data = await getExpensesByMonthYear(currentMonth, currentYear);
    setExpenses(data);
  };

  const editExpense = (id: string) => {
    navigation.navigate("add-expense", { expenseId: id });
  };

  const deleteExpense = async (id: string) => {
    await deleteExpenseById(id);
    loadExpenses();
    totalExpenseFn();
  };

  useEffect(() => {
    loadExpenses();
  }, []);

  useEffect(() => {
    totalExpenseFn();
    loadExpenses();
  }, [currentMonth, currentYear]);

  useFocusEffect(
    useCallback(() => {
      loadExpenses();
      totalExpenseFn();
    }, [currentMonth, currentYear]),
  );

  const renderItem = ({ item }: { item: any }) => (
    <View style={styles.card}>
      <View>
        <Text style={styles.expense}>{item.expense}</Text>
        <Text style={styles.createdAt}>
          <DateText value={item.createdAt} pattern="MMM dd, yyyy - hh:mm a" />
        </Text>
      </View>
      <View style={{ alignItems: "flex-end" }}>
        <Text
          style={[
            styles.expenseType,
            {
              backgroundColor:
                item.type === "MANDATORY"
                  ? COLORS.secondary100
                  : COLORS.warning100,
              color:
                item.type === "MANDATORY" ? COLORS.secondary : COLORS.warning,
            },
          ]}
        >
          {expenseType[item.type as keyof typeof expenseType]}
        </Text>
        <Text style={styles.amount}>₹ {item.amount}</Text>
      </View>
      <View style={{ ...commonStyles.flexRow, ...commonStyles.mt2 }}>
        <TouchableOpacity onPress={() => editExpense(item.id)}>
          <MaterialCommunityIcons
            name="pencil-outline"
            size={16}
            color={COLORS.success300}
          />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => showDeleteConfirmation(item.id)}>
          <MaterialCommunityIcons
            name="delete-forever"
            size={16}
            color={COLORS.warning300}
          />
        </TouchableOpacity>
      </View>
      {item.comment && (
        <View style={styles.commentContainer}>
          <Text style={styles.comment}>{item.comment}</Text>
        </View>
      )}
    </View>
  );

  const DateText = ({ value, pattern = "PP" }) => (
    <Text>{format(new Date(value), pattern)}</Text>
  );

  // Delete confirmation alert

  const showDeleteConfirmation = (id: string) => {
    Alert.alert(
      "Delete Expense",
      "Are you sure you want to delete this expense?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            deleteExpense(id);
          },
        },
      ],
    );
  };

  return (
    <View style={styles.container}>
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
  container: {
    ...commonStyles.containerWithPaddingLarge,
  },
  card: {
    ...commonStyles.cardPadded,
    ...commonStyles.flexBetween,
    ...commonStyles.mb2,
    boxShadow: `0 2px 4px ${COLORS.shadow}`,
    borderColor: COLORS.gray200,
    borderWidth: 1,
    flexWrap: "wrap",
  },
  expense: {
    fontWeight: "600",
    fontSize: 16,
    color: COLORS.text,
    ...commonStyles.mb2,
  },
  expenseType: {
    fontSize: 12,
    color: COLORS.textSecondary,
    ...commonStyles.mt1,
    ...commonStyles.px2,
    ...commonStyles.py1,
    ...commonStyles.rounded,
    ...commonStyles.mb2,
    fontWeight: "700",
  },
  createdAt: {
    fontSize: 12,
    color: COLORS.textSecondary,
    ...commonStyles.mt1,
  },
  amount: {
    fontWeight: "600",
    fontSize: 16,
    color: COLORS.black,
  },
  filterContainer: {
    ...commonStyles.flexRow,
    ...commonStyles.mb4,
    ...commonStyles.mt4,
  },
  placeholderStyle: {
    ...commonStyles.dropdownPlaceholder,
  },
  selectedTextStyle: {
    ...commonStyles.dropdownSelected,
  },
  noExpenses: {
    textAlign: "center",
    color: COLORS.textSecondary,
    marginTop: 20,
    fontSize: 16,
  },
  dropdown: {
    height: 40,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    backgroundColor: COLORS.transparent,
    borderColor: COLORS.border,
    flex: 1,
  },
  dropdownContainer: {
    borderRadius: 10,
    borderColor: COLORS.border,
  },
  totalExpenseContainer: {
    backgroundColor: COLORS.gray100,
    ...commonStyles.p2,
    borderRadius: 10,
    ...commonStyles.mb4,
    width: "100%",
    display: "flex",
    flexDirection: "row",
    color: COLORS.black,
    borderColor: COLORS.gray300,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "space-between",
  },
  totalExpenseTitle: {
    fontSize: 14,
    fontWeight: "600",
    textTransform: "capitalize",
  },
  totalExpense: {
    fontSize: 16,
    fontWeight: "700",
    marginLeft: "auto",
    color: COLORS.primary,
  },
  commentContainer: {
    width: "100%",
    marginTop: 8,
    borderTopColor: COLORS.gray200,
    borderTopWidth: 1,
    paddingTop: 8,
    paddingStart: 8,
  },
  comment: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontStyle: "italic",
  },
});
