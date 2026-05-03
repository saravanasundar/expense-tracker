import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useState } from "react";

import { Dropdown } from "react-native-element-dropdown";

import { COLORS } from "../src/theme/colors";
import { SPACING } from "../src/theme/spacing";
import { EXPENSE_OPTIONS } from "../src/constants/expenses";
import { saveExpense } from '../src/storage/expenseStorage';

export default function AddExpense() {
  const [expense, setExpense] = useState<string>("");
  const [amount, setAmount] = useState<number | null>(null);
  const [type, setType] = useState<string>("MANDATORY");

  const [isFocus, setIsFocus] = useState<boolean>(false);

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const dropdownData = EXPENSE_OPTIONS.map((item) => ({
    label: item,
    value: item,
  }));

  const validate = () => {
    let valid = true;
    let newErrors: { [key: string]: string } = {};

    if (!expense) {
      newErrors.expense = "Please select an expense";
      valid = false;
    }

    if (!amount || isNaN(amount)) {
      newErrors.amount = "Enter valid amount";
      valid = false;
    }

    if (!type) {
      newErrors.type = "Select expense type";
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const styles = StyleSheet.create({
    dropdown: {
      height: 55,
      borderWidth: 1,
      borderColor: errors.expense ? "red" : COLORS.border,
      borderRadius: 10,
      paddingHorizontal: 12,
      backgroundColor: COLORS.white,
    },

    dropdownContainer: {
      borderRadius: 10,
      borderColor: COLORS.border,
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

    searchInput: {
      height: 40,
      fontSize: 14,
      borderRadius: 8,

      // ❌ remove default border
      borderWidth: 0,
      outline: "none",

      // optional: cleaner look
      backgroundColor: "#f5f5f5",
      paddingHorizontal: 10,
    },

    iconStyle: {
      width: 20,
      height: 20,
    },
    container: {
      flex: 1,
      backgroundColor: COLORS.background,
      padding: SPACING.lg,
    },
    inputGroup: {
      marginBottom: SPACING.md,
    },
    label: {
      marginBottom: 6,
      color: COLORS.text,
      fontWeight: "500",
    },
    input: {
      backgroundColor: COLORS.white,
      padding: SPACING.md,
      borderRadius: 10,
      borderWidth: 1,
      borderColor: errors.amount ? "red" : COLORS.border,
    },

    // ✅ NEW
    pickerWrapper: {
      backgroundColor: COLORS.white,
      borderRadius: 10,
      borderWidth: 1,
      borderColor: COLORS.border,
      overflow: "hidden",
    },

    typeContainer: {
      flexDirection: "row",
      gap: SPACING.sm,
    },
    typeButton: {
      flex: 1,
      padding: SPACING.md,
      borderRadius: 10,
      borderWidth: 1,
      borderColor: COLORS.border,
      alignItems: "center",
    },
    activeType: {
      backgroundColor: COLORS.primary,
      borderColor: COLORS.primary,
    },
    typeText: {
      color: COLORS.text,
    },
    saveButton: {
      marginTop: SPACING.lg,
      backgroundColor: COLORS.primary,
      padding: SPACING.md,
      borderRadius: 12,
      alignItems: "center",
    },
    saveText: {
      color: "#fff",
      fontWeight: "600",
      fontSize: 16,
    },
  });

  return (
    <View style={styles.container}>
      {/* Expense Dropdown */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Expense</Text>

        <Dropdown
          style={[styles.dropdown, isFocus && { borderColor: COLORS.primary }]}
          containerStyle={styles.dropdownContainer}
          placeholderStyle={styles.placeholderStyle}
          selectedTextStyle={styles.selectedTextStyle}
          inputSearchStyle={styles.searchInput}
          iconStyle={styles.iconStyle}
          data={dropdownData}
          search
          maxHeight={300}
          labelField="label"
          valueField="value"
          placeholder="Select Expense"
          searchPlaceholder="Search expense..."
          value={expense}
          onFocus={() => setIsFocus(true)}
          onBlur={() => setIsFocus(false)}
          onChange={(item) => {
            setExpense(item.value);
            setIsFocus(false);
          }}
        />
        {errors.expense && (
          <Text style={styles.errorText}>{errors.expense}</Text>
        )}
      </View>

      {/* Amount */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Amount (₹)</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter amount"
          keyboardType="numeric"
          value={amount}
          onChangeText={setAmount}
        />
        {errors.amount && <Text style={styles.errorText}>{errors.amount}</Text>}
      </View>

      {/* Type Selector */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Type</Text>

        <View style={styles.typeContainer}>
          <TouchableOpacity
            style={[
              styles.typeButton,
              type === "MANDATORY" && styles.activeType,
            ]}
            onPress={() => setType("MANDATORY")}
          >
            <Text style={styles.typeText}>Mandatory</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.typeButton,
              type === "NON_MANDATORY" && styles.activeType,
            ]}
            onPress={() => setType("NON_MANDATORY")}
          >
            <Text style={styles.typeText}>Non-Mandatory</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Save Button */}
      <TouchableOpacity
        style={styles.saveButton}
        onPress={async () => {
          if (validate()) {
            const data = {
              expense,
              amount,
              type,
              month: new Date().toLocaleString('default', { month: 'long' }),
              year: new Date().getFullYear(),
              id: Date.now().toString()
            };

            await saveExpense(data);

            // reset form
            setExpense('');
            setAmount(null);
            setType('MANDATORY');

            alert('Expense saved!');

            // TODO: save to storage
          }
        }}
      >
        <Text style={styles.saveText}>Save Expense</Text>
      </TouchableOpacity>
    </View>
  );
}
