import { View, Text } from "react-native"
import { useLocalSearchParams } from "expo-router"

const Item = () => {
  const params = useLocalSearchParams()

  console.log(params?.item)

  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-xl font-bold text-blue-500">Item screen</Text>
      <Text className="text-xl font-bold text-blue-500">
        ID: {params?.item}
      </Text>
    </View>
  )
}

export default Item
