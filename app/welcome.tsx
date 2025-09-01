import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';

export default function WelcomeScreen() {
  const handleSignIn = () => {
    // Navigate to the sign in screen
    router.push('/signin');
  };

  const handleCreateAccount = () => {
    // Navigate to sign up screen
    router.push('/signup');
  };

  return (
    <View className="flex-1 bg-black">
      {/* Top black section */}
      <View className="flex-1" />
      
      {/* Bottom white section with content */}
      <View className="bg-white rounded-t-3xl px-8 py-10">
        {/* Small handle bar */}
        <View className="w-12 h-1 bg-black rounded-full self-center mb-8" />
        
        {/* Welcome text */}
        <View className="mb-12">
          <Text className="text-3xl font-bold text-black text-center mb-4">
            Welcome Back
          </Text>
          <Text className="text-gray-600 text-center text-base leading-relaxed">
            Welcome to our space of making your life the{'\n'}
            easiest you can ever imagine.
          </Text>
        </View>

        {/* Buttons */}
        <View className="space-y-4">
          {/* Sign In Button */}
          <TouchableOpacity
            className="bg-black py-4 rounded-xl w-full"
            onPress={handleSignIn}
          >
            <Text className="text-white text-center font-semibold text-lg">
              Sign In
            </Text>
          </TouchableOpacity>

          {/* Create Account Button */}
          <TouchableOpacity
            className="bg-white border-2 border-gray-300 py-4 rounded-xl w-full mt-4"
            onPress={handleCreateAccount}
          >
            <Text className="text-black text-center font-semibold text-lg">
              Create an Account
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
