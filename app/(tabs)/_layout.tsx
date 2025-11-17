import React from "react";
import { Tabs } from "expo-router";
import {Ionicons} from "@expo/vector-icons"
import useTheme from "@/hooks/useTheme";

const TabsLayout = () => {
  const {colors} = useTheme()
  return (
    <Tabs screenOptions={{
      tabBarActiveTintColor: colors.primary,
      tabBarInactiveTintColor: colors.textMuted,
      tabBarStyle:{
        backgroundColor: colors.surface,
        height: 90,
        borderTopWidth: 1,
        paddingBottom: 30,
        paddingTop: 10,
        borderTopColor: colors.border,
      },
      tabBarLabelStyle:{
        fontSize: 13,
        fontWeight: 600
      },
      headerShown: false
    }}>
      <Tabs.Screen 
        name="index"
        options={{
          title: "Todos",
          tabBarIcon: ({color, size})=>(
            <Ionicons name="flash-outline" size={24} color={color} />
          )
        }}
      />
       <Tabs.Screen 
        name="settings"
        options={{
          title: "Settings",
          tabBarIcon: ({color, size})=>(
            <Ionicons name="settings-outline" size={24} color={color} />
          )
        }}
      />
    </Tabs>
  );
};

export default TabsLayout;
