import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Tabs, useRouter } from "expo-router";
import { TouchableOpacity } from "react-native";
import { COLORS } from "../src/theme/colors";

export default function Layout() {
  const router = useRouter();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: COLORS.success,
        tabBarInactiveTintColor: COLORS.gray700,
        tabBarStyle: {
          backgroundColor: COLORS.white,
          borderTopColor: COLORS.gray400,
          borderTopWidth: 1,
          paddingBottom: 8,
          height: 70,
        },
        headerShown: true,
        headerStyle: {
          backgroundColor: COLORS.primary700,
        },
        headerTintColor: COLORS.white,
        headerTitleAlign: "center",
        headerTitleStyle: {
          fontWeight: "600",
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "500",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Dashboard",
          headerShown: false,
          tabBarLabel: "Dashboard",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons
              name="home-outline"
              color={color}
              size={size}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="add-expense"
        options={{
          title: "Add Expense",
          headerShown: true,
          headerLeft: () => (
            <TouchableOpacity
              onPress={() => router.push("/")}
              style={{ paddingLeft: 16 }}
            >
              <MaterialCommunityIcons
                name="arrow-left"
                size={24}
                color={COLORS.white}
              />
            </TouchableOpacity>
          ),
          tabBarLabel: "Add",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons
              name="plus-circle-outline"
              color={color}
              size={size}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="expenses"
        options={{
          title: "Expenses",
          headerShown: true,
          headerLeft: () => (
            <TouchableOpacity
              onPress={() => router.push("/")}
              style={{ paddingLeft: 16 }}
            >
              <MaterialCommunityIcons
                name="arrow-left"
                size={24}
                color={COLORS.white}
              />
            </TouchableOpacity>
          ),
          tabBarLabel: "Expenses",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons
              name="note-text-outline"
              color={color}
              size={size}
            />
          ),
        }}
      />
    </Tabs>
  );
}
