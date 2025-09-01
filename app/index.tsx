import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';

export default function LandingPage() {
  const handleGetStarted = () => {
    router.push('/welcome');
  };

  return (
    <View className="flex-1 bg-white">
      {/* Main Content */}
      <View className="flex-1 justify-center items-center px-8">
        {/* Hero Section */}
        <View className="items-center mb-12">
          <Text className="text-4xl font-bold text-black text-center mb-6">
            Do it for me
          </Text>
          <View className="h-px bg-black w-24 mb-6" />
          <Text className="text-lg text-gray-600 text-center leading-relaxed">
            Your AI assistant that gets things done.{'\n'}
            Just tell us what you need, and we&apos;ll handle the rest.
          </Text>
        </View>

        {/* Features */}
        <View className="w-full max-w-sm mb-12">
          <View className="border border-black rounded-md p-4 mb-3">
            <Text className="text-black font-semibold text-base mb-1">
              Smart Task Processing
            </Text>
            <Text className="text-sm text-gray-600">
              Our AI understands your requests and creates actionable plans
            </Text>
          </View>
          
          <View className="border border-black rounded-md p-4 mb-3">
            <Text className="text-black font-semibold text-base mb-1">
              Human Approval
            </Text>
            <Text className="text-sm text-gray-600">
              Review and approve all actions before execution
            </Text>
          </View>
          
          <View className="border border-black rounded-md p-4">
            <Text className="text-black font-semibold text-base mb-1">
              Real Execution
            </Text>
            <Text className="text-sm text-gray-600">
              From ordering groceries to sending messages - we do it all
            </Text>
          </View>
        </View>

        {/* CTA Button */}
        <TouchableOpacity
          className="bg-black px-8 py-4 rounded-md w-full max-w-sm"
          onPress={handleGetStarted}
        >
          <Text className="text-white text-center font-semibold text-lg">
            Get Started
          </Text>
        </TouchableOpacity>
      </View>

      {/* Footer */}
      <View className="px-8 pb-8">
        <View className="h-px bg-black mb-4" />
        <Text className="text-xs text-gray-500 text-center">
          Powered by AI • Built for productivity
        </Text>
      </View>
    </View>
  );
}
