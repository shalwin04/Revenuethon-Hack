import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { router } from 'expo-router';

export default function SignInScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const handleSignIn = () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    
    // Simulate sign in success
    Alert.alert('Success', 'Signed in successfully!', [
      { text: 'OK', onPress: () => router.push('/(tabs)') }
    ]);
  };

  const handleGoogleSignIn = () => {
    // Simulate Google sign in
    Alert.alert('Google Sign In', 'Google sign in would be implemented here', [
      { text: 'OK', onPress: () => router.push('/(tabs)') }
    ]);
  };

  const navigateToSignUp = () => {
    router.push('/signup');
  };

  const handleForgotPassword = () => {
    Alert.alert('Forgot Password', 'Password reset would be implemented here');
  };

  return (
    <View className="flex-1 bg-black">
      <View className="flex-1 justify-center px-8">
        {/* Header */}
        <View className="mb-8">
          <Text className="text-white text-3xl font-bold text-left">
            Sign In
          </Text>
        </View>

        {/* Form Fields */}
        <View className="space-y-6 mb-6">
          {/* Email Address */}
          <View>
            <Text className="text-white text-base mb-2">Email Address</Text>
            <TextInput
              className="bg-white rounded-lg px-4 py-4 text-black text-base"
              value={email}
              onChangeText={setEmail}
              placeholder=""
              placeholderTextColor="#999"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          {/* Password */}
          <View>
            <Text className="text-white text-base mb-2">Password</Text>
            <TextInput
              className="bg-white rounded-lg px-4 py-4 text-black text-base"
              value={password}
              onChangeText={setPassword}
              placeholder=""
              placeholderTextColor="#999"
              secureTextEntry
            />
          </View>
        </View>

        {/* Remember Me and Forgot Password */}
        <View className="flex-row justify-between items-center mb-8">
          <TouchableOpacity
            className="flex-row items-center"
            onPress={() => setRememberMe(!rememberMe)}
          >
            <View className={`w-5 h-5 border-2 border-white rounded mr-3 ${rememberMe ? 'bg-white' : ''}`}>
              {rememberMe && (
                <Text className="text-black text-xs text-center leading-4">✓</Text>
              )}
            </View>
            <Text className="text-white text-sm">Remember me</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={handleForgotPassword}>
            <Text className="text-white text-sm">Forgot Password</Text>
          </TouchableOpacity>
        </View>

        {/* Sign In Button */}
        <TouchableOpacity
          className="bg-gray-600 py-4 rounded-xl mb-8"
          onPress={handleSignIn}
        >
          <Text className="text-white text-center font-semibold text-lg">
            Sign In
          </Text>
        </TouchableOpacity>

        {/* Divider */}
        <View className="flex-row items-center mb-6">
          <View className="flex-1 h-px bg-gray-600" />
          <Text className="text-gray-400 mx-4 text-sm">Or Continue with</Text>
          <View className="flex-1 h-px bg-gray-600" />
        </View>

        {/* Google Button */}
        <TouchableOpacity
          className="flex-row items-center justify-center py-4 border border-gray-600 rounded-xl mb-6"
          onPress={handleGoogleSignIn}
        >
          <Text className="text-white text-lg mr-2">G</Text>
          <Text className="text-white font-medium text-base">Google</Text>
        </TouchableOpacity>

        {/* Sign Up Link */}
        <View className="flex-row justify-center">
          <Text className="text-gray-400 text-sm">Don&apos;t have an account? </Text>
          <TouchableOpacity onPress={navigateToSignUp}>
            <Text className="text-white text-sm font-medium">Sign up</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
