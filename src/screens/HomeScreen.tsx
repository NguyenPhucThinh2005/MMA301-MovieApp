import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, ActivityIndicator, ScrollView, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { getTrendingMovies, getPopularMovies, getUpcomingMovies, Movie, tmdbImageBase, tmdbImageOriginal } from '../services/api';
import { RootStackParamList } from '../navigation/types';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Tabs'>;

export const HomeScreen = () => {
  const [trending, setTrending] = useState<Movie[]>([]);
  const [popular, setPopular] = useState<Movie[]>([]);
  const [upcoming, setUpcoming] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation<NavigationProp>();

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      const [trendData, popData, upData] = await Promise.all([
        getTrendingMovies(),
        getPopularMovies(),
        getUpcomingMovies()
      ]);
      setTrending(trendData.results);
      setPopular(popData.results);
      setUpcoming(upData.results);
    } catch (error) {
      console.error('Error fetching movies:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderFeatured = () => {
    if (trending.length === 0) return null;
    const featured = trending[0];
    return (
      <TouchableOpacity 
        activeOpacity={0.9}
        onPress={() => navigation.navigate('MovieDetail', { movie: featured })}
        className="relative mb-6"
      >
        <Image 
          source={{ uri: `${tmdbImageOriginal}${featured.poster_path}` }} 
          style={{ width, height: 500 }}
        />
        <LinearGradient
          colors={['transparent', 'rgba(15,23,42,0.8)', '#0f172a']}
          className="absolute bottom-0 w-full pt-32 pb-4 justify-end items-center"
        >
          <Text className="text-white text-3xl font-bold mb-3 text-center px-4">{featured.title || (featured as any).name}</Text>
          <View className="flex-row justify-center space-x-2">
            <View className="border border-blue-500 rounded-full px-4 py-1"><Text className="text-blue-500 text-xs font-semibold">Action</Text></View>
            <View className="border border-blue-500 rounded-full px-4 py-1"><Text className="text-blue-500 text-xs font-semibold">{featured.release_date?.substring(0,4) || '2023'}</Text></View>
          </View>
        </LinearGradient>
      </TouchableOpacity>
    );
  };

  const renderMovieItem = ({ item }: { item: Movie }) => (
    <TouchableOpacity 
      className="mr-4"
      onPress={() => navigation.navigate('MovieDetail', { movie: item })}
    >
      <Image 
        source={{ uri: `${tmdbImageBase}${item.poster_path}` }} 
        className="w-32 h-48 rounded-xl"
      />
      <Text className="text-white text-sm font-semibold mt-2 w-32" numberOfLines={1}>
        {item.title || (item as any).name}
      </Text>
    </TouchableOpacity>
  );

  const renderSection = (title: string, data: Movie[]) => (
    <View className="px-4 mb-8">
      <View className="flex-row justify-between items-center mb-4">
        <Text className="text-white text-xl font-bold">{title}</Text>
        <TouchableOpacity><Text className="text-blue-500 font-semibold">See all</Text></TouchableOpacity>
      </View>
      <FlatList
        data={data}
        renderItem={renderMovieItem}
        keyExtractor={item => item.id.toString() + title}
        horizontal
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );

  if (loading) {
    return (
      <View className="flex-1 bg-slate-900 justify-center items-center">
        <ActivityIndicator size="large" color="#3b82f6" />
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-slate-900" bounces={false} contentContainerStyle={{ paddingBottom: 20 }}>
      {renderFeatured()}
      {renderSection("Top Trending This Week", trending.slice(1))}
      {renderSection("Popular Right Now", popular)}
      {renderSection("Upcoming Movies", upcoming)}
    </ScrollView>
  );
};
