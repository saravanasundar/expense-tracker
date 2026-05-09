import { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { getExpenses } from "../src/storage/expenseStorage";
import { COLORS } from "../src/theme/colors";
import { commonStyles } from "../src/theme/commonStyles";

export default function ExpenseList() {
  const [expenses, setExpenses] = useState([]);

  const loadExpenses = async () => {
    const data = await getExpenses();
    setExpenses(data);
  };

  useEffect(() => {
    loadExpenses();
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View>
        <Text style={styles.expense}>{item.expense}</Text>
        <Text style={styles.type}>{item.type}</Text>
      </View>

      <Text style={styles.amount}>₹ {item.amount}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={expenses}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={<Text>No expenses yet</Text>}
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
  },
  expense: {
    fontWeight: "600",
    fontSize: 16,
    color: COLORS.text,
  },
  type: {
    fontSize: 12,
    color: COLORS.textSecondary,
    ...commonStyles.mt1,
  },
  amount: {
    fontWeight: "700",
    fontSize: 16,
    color: COLORS.primary,
  },
});
