import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { router } from 'expo-router';

import { COLORS } from '../src/theme/colors';
import { SPACING } from '../src/theme/spacing';

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Expense Tracker</Text>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, styles.primaryBtn]}
          onPress={() => router.push('/add-expense')}
        >
          <Text style={styles.buttonText}>Add Expense</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.secondaryBtn]}
          onPress={() => router.push('/expenses')}
        >
          <Text style={styles.buttonText}>View Expenses</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: SPACING.lg,
    justifyContent: 'center'
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    marginBottom: SPACING.xl,
    textAlign: 'center'
  },
  buttonContainer: {
    gap: SPACING.md
  },
  button: {
    padding: SPACING.md,
    borderRadius: 12,
    alignItems: 'center'
  },
  primaryBtn: {
    backgroundColor: COLORS.primary
  },
  secondaryBtn: {
    backgroundColor: COLORS.secondary
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600'
  }
});