import { Text, TouchableOpacity, View } from "react-native"
import {
  ExternalPathString,
  Href,
  Link,
  router,
  Slot,
  Stack
} from "expo-router"
import { SafeAreaView } from "react-native-safe-area-context"

// no vh, dvh , so use flex-1
// height: "100vh" - wrong

interface NavItem {
  title: string
  path: Href
}

const NavItems: NavItem[] = [
  { title: "Home", path: "/" },
  { title: "About", path: "/about" },
  { title: "Me", path: "/me" },
  { title: "Test", path: "/test/sample" },
  { title: "Login", path: "/login" }
]

const RootLayout = () => {
  return (
    <SafeAreaView className="flex-1">
      {/* <Slot /> */}
      <Stack screenOptions={{ animation: "fade" }}>
        <Stack.Screen
          name="index"
          options={{
            title: "Home",
            animation: "ios_from_right",
            headerStyle: { backgroundColor: "red" }
          }}
        />
        <Stack.Screen name="about" options={{ title: "About" }} />
        <Stack.Screen name="me" options={{ title: "ME" }} />
      </Stack>
      <View className="w-full bg-green-500 flex-row justify-evenly">
        {NavItems.map((data) => (
          <TouchableOpacity
            className="p-3"
            onPress={() => router.navigate(data.path)}
          >
            <Text className="text-white font-bold">{data.title}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  )
}

export default RootLayout
