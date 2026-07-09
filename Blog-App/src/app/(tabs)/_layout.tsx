import { Tabs } from "expo-router";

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
      tabBarInactiveTintColor: '#94a3b8',
    }}>
      <Tabs.Screen name="index" options={{ title: "Home" }} />
      <Tabs.Screen name="myPosts" options={{ title: "My Posts" }} />
      <Tabs.Screen name="addPost" options={{ title: "Add Post" }} />
      <Tabs.Screen name="settings" options={{ title: "Settings" }} />
    </Tabs>
  )
}
