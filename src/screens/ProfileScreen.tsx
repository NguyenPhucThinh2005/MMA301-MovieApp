import React, { useState } from 'react';
import { View, Text, Switch, Image, ScrollView, TouchableOpacity } from 'react-native';

export const ProfileScreen = () => {
  const [notification, setNotification] = useState(true);
  const [autoplay, setAutoplay] = useState(false);
  const [isDark, setIsDark] = useState(true);

  return (
    <ScrollView className="flex-1 bg-slate-900 px-4 pt-12">
      <View className="items-center mb-8">
        <Image 
          source={{ uri: 'https://i.pravatar.cc/150?img=11' }}
          className="w-24 h-24 rounded-full border-4 border-blue-500 mb-4"
        />
        <Text className="text-white text-2xl font-bold">Dima</Text>
        <Text className="text-slate-400">dimakurelenko.dk@gmail.com</Text>
        <TouchableOpacity className="bg-slate-800 rounded-full py-3 px-8 mt-4 border border-blue-500">
          <Text className="text-blue-500 font-bold">👑 Subscribe Now</Text>
        </TouchableOpacity>
      </View>

      <View className="bg-slate-800 rounded-2xl p-4 mb-4">
        <View className="flex-row justify-between items-center py-3 border-b border-slate-700">
          <Text className="text-white font-semibold text-lg">Notification</Text>
          <Switch value={notification} onValueChange={setNotification} trackColor={{ true: '#3b82f6' }} />
        </View>
        <View className="flex-row justify-between items-center py-3 border-b border-slate-700">
          <Text className="text-white font-semibold text-lg">Language</Text>
          <View className="flex-row items-center">
            <Text className="text-slate-400 mr-2">English (US)</Text>
            <Text className="text-slate-500">{'>'}</Text>
          </View>
        </View>
        <View className="flex-row justify-between items-center py-3">
          <Text className="text-white font-semibold text-lg">Autoplay Videos</Text>
          <Switch value={autoplay} onValueChange={setAutoplay} trackColor={{ true: '#3b82f6' }} />
        </View>
      </View>

      <View className="flex-row bg-slate-800 rounded-2xl p-1 mb-4">
        <TouchableOpacity 
          className={`flex-1 py-3 rounded-xl items-center ${isDark ? 'bg-blue-500' : 'bg-transparent'}`}
          onPress={() => setIsDark(true)}
        >
          <Text className={`${isDark ? 'text-white' : 'text-slate-400'} font-bold`}>🌙 Dark Mode</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          className={`flex-1 py-3 rounded-xl items-center ${!isDark ? 'bg-blue-500' : 'bg-transparent'}`}
          onPress={() => setIsDark(false)}
        >
          <Text className={`${!isDark ? 'text-white' : 'text-slate-400'} font-bold`}>☀️ Light Mode</Text>
        </TouchableOpacity>
      </View>

      <View className="bg-slate-800 rounded-2xl p-4 mb-10">
        <TouchableOpacity className="flex-row justify-between items-center py-3">
          <Text className="text-white font-semibold text-lg">Contact Support</Text>
          <Text className="text-slate-500">{'>'}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};
