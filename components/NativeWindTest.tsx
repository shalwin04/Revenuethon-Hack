import React from 'react';
import { View, Text } from 'react-native';

export default function NativeWindTest() {
  return (
    <View className="flex-1 justify-center items-center bg-blue-500 p-4">
      <Text className="text-white text-xl font-bold mb-4">
        🎉 NativeWind is working!
      </Text>
      <View className="bg-white rounded-lg p-4 shadow-lg">
        <Text className="text-gray-800 text-center">
          This text is styled with Tailwind CSS classes through NativeWind
        </Text>
      </View>
    </View>
  );
}
