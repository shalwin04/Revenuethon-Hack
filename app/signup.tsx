import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { router } from 'expo-router';

export default function SignUpScreen() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');

  const handleSignUp = () => {
    if (!fullName || !email || !phoneNumber || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    
    // Simulate sign up success
    Alert.alert('Success', 'Account created successfully!', [
      { text: 'OK', onPress: () => router.push('/(tabs)') }
    ]);
  };

  const handleGoogleSignUp = () => {
    // Simulate Google sign up
    Alert.alert('Google Sign Up', 'Google sign up would be implemented here', [
      { text: 'OK', onPress: () => router.push('/(tabs)') }
    ]);
  };

  const navigateToSignIn = () => {
    router.push('/signin');
  };

  return (
    <View className="flex-1 bg-black">
      <View className="flex-1 justify-center px-8">
        {/* Header */}
        <View className="mb-8">
          <Text className="text-white text-3xl font-bold text-left mb-2">
            Create an Account
          </Text>
          <TouchableOpacity onPress={navigateToSignIn}>
            <Text className="text-gray-400 text-base">
              Sign in?
            </Text>
          </TouchableOpacity>
        </View>

        {/* Form Fields */}
        <View className="space-y-6 mb-8">
          {/* Full Name */}
          <View>
            <Text className="text-white text-base mb-2">Full Name</Text>
            <TextInput
              className="bg-white rounded-lg px-4 py-4 text-black text-base"
              value={fullName}
              onChangeText={setFullName}
              placeholder=""
              placeholderTextColor="#999"
            />
          </View>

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

          {/* Phone Number */}
          <View>
            <Text className="text-white text-base mb-2">Phone Number</Text>
            <TextInput
              className="bg-white rounded-lg px-4 py-4 text-black text-base"
              value={phoneNumber}
              onChangeText={setPhoneNumber}
              placeholder=""
              placeholderTextColor="#999"
              keyboardType="phone-pad"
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

        {/* Sign Up Button */}
        <TouchableOpacity
          className="bg-gray-600 py-4 rounded-xl mb-8"
          onPress={handleSignUp}
        >
          <Text className="text-white text-center font-semibold text-lg">
            Sign UP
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
          className="flex-row items-center justify-center py-4 border border-gray-600 rounded-xl"
          onPress={handleGoogleSignUp}
        >
          <Text className="text-white text-lg mr-2">G</Text>
          <Text className="text-white font-medium text-base">Google</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
