import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Stack, useRouter } from "expo-router";
import React from 'react';
import { TouchableOpacity } from "react-native";

export default function AuthLayout() {
  const router = useRouter();
  return (
    <Stack>
      <Stack.Screen
        name="(tabs)"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="(modal)/location"
        options={{
          // headerShown: true,
          presentation: "formSheet",
          sheetAllowedDetents: [0.7],
          title: "",
          sheetCornerRadius: 16,
          headerShadowVisible: false,
          headerRight: () => (
            <TouchableOpacity
              style={{
                padding: 4,
                borderRadius: 20,
                backgroundColor: Colors.light,
              }}
              onPress={() => router.dismiss()}
            >
              <Ionicons name="close-sharp" size={28} />
            </TouchableOpacity>
          )
        }}
      />
      <Stack.Screen
        name="(modal)/filter"
        options={{
          // headerShown: true,
          presentation: "formSheet",
          contentStyle: {
            backgroundColor: "#fff"
          },
          sheetAllowedDetents: [0.8],
          title: "",
          sheetCornerRadius: 16,
          headerShadowVisible: false,
          headerRight: () => (
            <TouchableOpacity
              style={{
                padding: 4,
                borderRadius: 20,
                backgroundColor: Colors.light,
              }}
              onPress={() => router.dismiss()}
            >
              <Ionicons name="close-sharp" size={28} />
            </TouchableOpacity>
          )
        }}
      />
    </Stack>
  )
}