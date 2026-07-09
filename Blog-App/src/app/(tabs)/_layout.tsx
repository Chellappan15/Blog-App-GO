import { Tabs } from "expo-router";
import { MaterialIcons } from '@react-native-vector-icons/material-icons';

export default function _layout() {
  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarStyle: {
        backgroundColor: '#0f172a',
        borderTopColor: '#1e293b',
        height: 60,
        paddingBottom: 5,
      },
      tabBarActiveTintColor: '#38bdf8',
      tabBarInactiveTintColor: '#94a3b8'
    }}>
      <Tabs.Screen name="index" options={{ title: "Home", tabBarIcon: () => <MaterialIcons name="home" size={24} color="#38bdf8" /> }} />
      <Tabs.Screen name="myPosts" options={{ title: "My Posts", tabBarIcon: () => <MaterialIcons name="list" size={24} color="#38bdf8" /> }} />
      <Tabs.Screen name="addPost" options={{ title: "Add Post", tabBarIcon: () => <MaterialIcons name="post-add" size={24} color="#38bdf8" /> }} />
      <Tabs.Screen name="settings" options={{ title: "Settings", tabBarIcon: () => <MaterialIcons name="settings" size={24} color="#38bdf8" /> }} />
    </Tabs>
  )
}
