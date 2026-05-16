import React, { useCallback, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from "@react-navigation/native";
import { Dropdown } from "react-native-element-dropdown";
import { EXPENSE_OPTIONS } from "../src/constants/expenses";
import {
  getExpenseById,
  saveExpense,
  updateExpensefn,
} from "../src/storage/expenseStorage";
import { COLORS } from "../src/theme/colors";
import { commonStyles } from "../src/theme/commonStyles";
import { SPACING } from "../src/theme/spacing";

export default function AddExpense() {
  const [expense, setExpense] = useState<string>("");
  const [amount, setAmount] = useState<number | null>(null);
  const [type, setType] = useState<string>("MANDATORY");
  const route = useRoute();
  const expenseId = route.params?.expenseId as string | undefined;
  const [, setEditingExpenseId] = useState<string | null>(expenseId ?? null);
  const [comment, setComment] = useState<string>("");

  const navigation = useNavigation();
  const loadEditingExpense = useCallback(async () => {
    if (!expenseId) {
      return;
    }

    const expenseToEdit = await getExpenseById(expenseId);
    if (!expenseToEdit) {
      console.log(`Expense not found for edit id: ${expenseId}`);
      setEditingExpenseId(null);
      return;
    }

    setEditingExpenseId(expenseId);
    setExpense(expenseToEdit.expense || "");
    setAmount(Number(expenseToEdit.amount) || null);
    setType(expenseToEdit.type || "MANDATORY");
    setComment(expenseToEdit.comment || "");
    console.log("Editing expense:", expenseToEdit);
  }, [expenseId]);

  const [isFocus, setIsFocus] = useState<boolean>(false);

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const dropdownData = EXPENSE_OPTIONS.map((item) => ({
    label: item,
    value: item,
  }));

  const resetForm = () => {
    setExpense("");
    setAmount(null);
    setType("MANDATORY");
    setIsFocus(false);
    setErrors({});
  };

  useFocusEffect(
    useCallback(() => {
      if (expenseId) {
        loadEditingExpense();
      } else {
        resetForm();
        setEditingExpenseId(null);
      }

      return () => {
        resetForm();
        setEditingExpenseId(null);
      };
    }, [expenseId, loadEditingExpense]),
  );

  useFocusEffect(
    useCallback(() => {
      return () => {
        navigation.setParams({ expenseId: null });
      };
    }, [navigation]),
  );

  const validate = () => {
    let valid = true;
    let newErrors: { [key: string]: string } = {};

    if (!expense) {
      newErrors.expense = "Please select an expense type";
      valid = false;
    }

    if (!amount || isNaN(amount)) {
      newErrors.amount = "Please enter valid amount";
      valid = false;
    }

    if (!type) {
      newErrors.type = "Select expense type";
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const addExpense = async () => {
    if (validate()) {
      const data = {
        expense,
        amount,
        type,
        month: new Date().toLocaleString("default", { month: "long" }),
        year: new Date().getFullYear(),
        createdAt: Date.now(),
        comment,
        id: Date.now().toString(),
      };

      await saveExpense(data);

      // reset form
      setExpense("");
      setAmount(null);
      setType("MANDATORY");
      setComment("");

      alert("Expense saved!");
      navigation.goBack();
    }
  };

  const updateExpense = async () => {
    if (validate() && expenseId) {
      const data = {
        expense,
        amount,
        type,
        comment,
        id: expenseId,
      };

      await updateExpensefn(data);

      setExpense("");
      setAmount(null);
      setType("MANDATORY");
      setComment("");

      alert("Expense updated!");
      navigation.goBack();
    }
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
    textarea: {
      ...commonStyles.input,
      height: 60,
      textAlignVertical: "top",
      borderColor: COLORS.border,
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
      alignItems: "center",
      backgroundColor: COLORS.gray200,
      borderColor: COLORS.gray400,
    },
    activeType: {
      backgroundColor: COLORS.warning100,
      borderColor: COLORS.warning400,
    },
    activeTypeText: {
      color: COLORS.warning800,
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

      {/* Comments */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Comment</Text>
        <TextInput
          style={styles.textarea}
          placeholder="Enter comment"
          value={comment}
          onChangeText={setComment}
          multiline
        />
      </View>

      {/* Save Button */}
      <TouchableOpacity
        style={styles.saveButton}
        disabled={Object.keys(errors).length > 0}
        onPress={() => (expenseId ? updateExpense() : addExpense())}
      >
        <Text style={styles.saveText}>
          {expenseId ? "Update Expense" : "Save Expense"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}
