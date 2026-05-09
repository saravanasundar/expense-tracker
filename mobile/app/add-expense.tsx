import { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { Dropdown } from "react-native-element-dropdown";

import { EXPENSE_OPTIONS } from "../src/constants/expenses";
import { saveExpense } from "../src/storage/expenseStorage";
import { COLORS } from "../src/theme/colors";
import { commonStyles } from "../src/theme/commonStyles";
import { SPACING } from "../src/theme/spacing";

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
    container: {
      ...commonStyles.containerWithPaddingLarge,
    },
    inputGroup: {
      ...commonStyles.mb4,
    },
    label: {
      ...commonStyles.labelLarge,
      ...commonStyles.mb2,
    },
    dropdown: {
      ...commonStyles.dropdown,
      borderColor: errors.expense ? COLORS.danger : COLORS.border,
    },
    dropdownContainer: {
      borderRadius: 10,
      borderColor: COLORS.border,
    },
    errorText: {
      ...commonStyles.errorText,
    },
    placeholderStyle: {
      ...commonStyles.dropdownPlaceholder,
    },
    selectedTextStyle: {
      ...commonStyles.dropdownSelected,
    },
    searchInput: {
      height: 40,
      fontSize: 14,
      borderRadius: 8,
      borderWidth: 0,
      backgroundColor: COLORS.gray100,
      ...commonStyles.px4,
    },
    iconStyle: {
      width: 20,
      height: 20,
    },
    input: {
      ...commonStyles.input,
      borderColor: errors.amount ? COLORS.danger : COLORS.border,
    },
    pickerWrapper: {
      backgroundColor: COLORS.white,
      borderRadius: 10,
      borderWidth: 1,
      borderColor: COLORS.border,
      overflow: "hidden",
    },
    typeContainer: {
      ...commonStyles.flexRow,
      gap: SPACING.sm,
    },
    typeButton: {
      flex: 1,
      ...commonStyles.p4,
      borderRadius: 10,
      borderWidth: 1,
      borderColor: COLORS.border,
      alignItems: "center",
    },
    activeType: {
      backgroundColor: COLORS.primary,
      borderColor: COLORS.primary,
    },
    activeTypeText: {
      color: COLORS.white,
      fontWeight: "500",
    },
    typeText: {
      color: COLORS.text,
      fontWeight: "500",
    },
    saveButton: {
      ...commonStyles.primaryButton,
      ...commonStyles.mt6,
    },
    saveText: {
      ...commonStyles.buttonText,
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
          value={amount ? amount.toString() : ""}
          onChangeText={(text) => setAmount(text ? parseFloat(text) : null)}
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
            <Text
              style={[
                styles.typeText,
                type === "MANDATORY" && styles.activeTypeText,
              ]}
            >
              Mandatory
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.typeButton,
              type === "NON_MANDATORY" && styles.activeType,
            ]}
            onPress={() => setType("NON_MANDATORY")}
          >
            <Text
              style={[
                styles.typeText,
                type === "NON_MANDATORY" && styles.activeTypeText,
              ]}
            >
              Non-Mandatory
            </Text>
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
              month: new Date().toLocaleString("default", { month: "long" }),
              year: new Date().getFullYear(),
              id: Date.now().toString(),
            };

            await saveExpense(data);

            // reset form
            setExpense("");
            setAmount(null);
            setType("MANDATORY");

            alert("Expense saved!");

            // TODO: save to storage
          }
        }}
      >
        <Text style={styles.saveText}>Save Expense</Text>
      </TouchableOpacity>
    </View>
  );
}
