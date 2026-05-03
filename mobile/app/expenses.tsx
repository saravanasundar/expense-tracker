import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useEffect, useState } from 'react';
import { getExpenses } from '../src/storage/expenseStorage';
import { COLORS } from "../src/theme/colors";
import { SPACING } from "../src/theme/spacing";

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
    flex: 1,
    padding: SPACING.lg,
    backgroundColor: COLORS.background
  },
  card: {
    backgroundColor: COLORS.white,
    padding: SPACING.md,
    borderRadius: 10,
    marginBottom: SPACING.sm,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  expense: {
    fontWeight: '600',
    fontSize: 16
  },
  type: {
    fontSize: 12,
    color: '#888'
  },
  amount: {
    fontWeight: '700',
    fontSize: 16
  }
});