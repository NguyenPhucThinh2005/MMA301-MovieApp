import React, { useState } from 'react';
import { View, Text, TextInput, FlatList, Image, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { searchMovies, Movie, tmdbImageBase } from '../services/api';
import { RootStackParamList } from '../navigation/types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Tabs'>;

export const SearchScreen = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation<NavigationProp>();

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    try {
      const data = await searchMovies(query);
      setResults(data.results);
    } catch (error) {
      console.error('Error searching movies:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderMovieItem = ({ item }: { item: Movie }) => (
    <TouchableOpacity 
      className="flex-row mb-4 bg-slate-800 rounded-xl overflow-hidden"
      onPress={() => navigation.navigate('MovieDetail', { movie: item })}
    >
      <Image 
        source={{ uri: `${tmdbImageBase}${item.poster_path}` }} 
        className="w-24 h-36"
      />
      <View className="flex-1 p-4 justify-center">
        <Text className="text-white text-lg font-bold mb-1" numberOfLines={2}>
          {item.title || (item as any).name}
        </Text>
        <Text className="text-slate-400 text-sm mb-2">{item.release_date?.substring(0,4)}</Text>
        <Text className="text-slate-300 text-xs" numberOfLines={3}>{item.overview}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View className="flex-1 bg-slate-900 px-4 pt-12">
      <Text className="text-white text-2xl font-bold mb-4">Explore</Text>
      <View className="flex-row items-center bg-slate-800 rounded-full px-4 mb-6">
        <TextInput
          className="flex-1 text-white py-3"
          placeholder="Search movies..."
          placeholderTextColor="#94a3b8"
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
        />
        <TouchableOpacity onPress={handleSearch}>
          <Text className="text-blue-500 font-semibold">Search</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#3b82f6" className="mt-10" />
      ) : (
        <FlatList
          data={results}
          renderItem={renderMovieItem}
          keyExtractor={item => item.id.toString()}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
             query && !loading ? <Text className="text-slate-400 text-center mt-10">No movies found.</Text> : null
          }
        />
      )}
    </View>
  );
};
