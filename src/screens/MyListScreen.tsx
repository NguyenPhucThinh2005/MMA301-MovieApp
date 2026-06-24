import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity } from 'react-native';
import { useNavigation, useIsFocused } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Movie, tmdbImageBase } from '../services/api';
import { RootStackParamList } from '../navigation/types';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Tabs'>;

export const MyListScreen = () => {
  const [favorites, setFavorites] = useState<Movie[]>([]);
  const navigation = useNavigation<NavigationProp>();
  const isFocused = useIsFocused();
  const insets = useSafeAreaInsets();

  useEffect(() => {
    if (isFocused) {
      loadFavorites();
    }
  }, [isFocused]);

  const loadFavorites = async () => {
    try {
      const stored = await AsyncStorage.getItem('favorites');
      if (stored) {
        setFavorites(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Error loading favorites', error);
    }
  };

  const renderMovieItem = ({ item }: { item: Movie }) => (
    <TouchableOpacity 
      className="flex-1 m-2"
      onPress={() => navigation.navigate('MovieDetail', { movie: item })}
    >
      <Image 
        source={{ uri: `${tmdbImageBase}${item.poster_path}` }} 
        className="w-full h-64 rounded-2xl"
        resizeMode="cover"
      />
      <Text className="text-white text-sm font-semibold mt-2 px-1" numberOfLines={1}>
        {item.title || (item as any).name}
      </Text>
      <View className="flex-row items-center px-1 mt-1">
        <Text className="text-yellow-400 text-xs font-bold mr-1">★ {item.vote_average?.toFixed(1) || 'N/A'}</Text>
        <Text className="text-slate-400 text-xs">{item.release_date?.substring(0,4)}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View className="flex-1 bg-slate-900 px-2" style={{ paddingTop: insets.top + 20 }}>
      <Text className="text-white text-3xl font-bold mb-6 px-4">My List</Text>
      
      <FlatList
        data={favorites}
        renderItem={renderMovieItem}
        keyExtractor={item => item.id.toString()}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
        ListEmptyComponent={
          <View className="items-center justify-center mt-20 px-6">
            <Text className="text-slate-400 text-center text-lg">You haven't added any movies to your list yet.</Text>
            <Text className="text-slate-500 text-center mt-2 text-sm">Tap the heart icon on a movie to add it here.</Text>
          </View>
        }
      />
    </View>
  );
};
