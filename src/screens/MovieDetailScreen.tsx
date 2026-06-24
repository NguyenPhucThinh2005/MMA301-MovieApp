import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, ActivityIndicator, Dimensions } from 'react-native';
import { RouteProp, useRoute, useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/types';
import { getMovieDetails, tmdbImageBase, tmdbImageOriginal } from '../services/api';
import YoutubePlayer from 'react-native-youtube-iframe';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

type DetailRouteProp = RouteProp<RootStackParamList, 'MovieDetail'>;

export const MovieDetailScreen = () => {
  const insets = useSafeAreaInsets();
  const route = useRoute<DetailRouteProp>();
  const navigation = useNavigation();
  const { movie } = route.params;
  const [details, setDetails] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    fetchDetails();
    checkFavorite();
  }, [movie.id]);

  const fetchDetails = async () => {
    try {
      const data = await getMovieDetails(movie.id);
      setDetails(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const checkFavorite = async () => {
    try {
      const stored = await AsyncStorage.getItem('favorites');
      if (stored) {
        const favorites = JSON.parse(stored);
        setIsFavorite(favorites.some((fav: any) => fav.id === movie.id));
      }
    } catch (error) {
      console.error(error);
    }
  };

  const toggleFavorite = async () => {
    try {
      const stored = await AsyncStorage.getItem('favorites');
      let favorites = stored ? JSON.parse(stored) : [];
      if (isFavorite) {
        favorites = favorites.filter((fav: any) => fav.id !== movie.id);
      } else {
        favorites.push(movie);
      }
      await AsyncStorage.setItem('favorites', JSON.stringify(favorites));
      setIsFavorite(!isFavorite);
    } catch (error) {
      console.error(error);
    }
  };

  if (loading || !details) {
    return (
      <View className="flex-1 bg-slate-900 justify-center items-center">
        <ActivityIndicator size="large" color="#3b82f6" />
      </View>
    );
  }

  const trailer = details.videos?.results?.find((vid: any) => vid.type === 'Trailer' && vid.site === 'YouTube');

  return (
    <ScrollView className="flex-1 bg-slate-900" bounces={false} contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}>
      {/* Header Image or Trailer */}
      {trailer ? (
        <View className="bg-black pt-10">
          <YoutubePlayer
            height={250}
            play={false}
            videoId={trailer.key}
          />
        </View>
      ) : (
        <Image 
          source={{ uri: `${tmdbImageOriginal}${movie.backdrop_path || movie.poster_path}` }}
          style={{ width, height: 300 }}
        />
      )}

      {/* Back button overlay */}
      <TouchableOpacity 
        className="absolute top-12 left-4 w-10 h-10 bg-black/50 rounded-full justify-center items-center"
        onPress={() => navigation.goBack()}
      >
        <Text className="text-white font-bold">{'<'}</Text>
      </TouchableOpacity>

      <View className="px-6 py-4">
        {/* Title */}
        <Text className="text-white text-2xl font-bold mb-2">{movie.title || (movie as any).name}</Text>
        
        {/* Actions */}
        <View className="flex-row justify-around my-4 border-b border-slate-700 pb-4">
          <TouchableOpacity 
            className="items-center"
            onPress={toggleFavorite}
          >
            <View className={`w-14 h-14 rounded-full justify-center items-center mb-2 ${isFavorite ? 'bg-red-500/20' : 'bg-slate-800'}`}>
              <Ionicons name={isFavorite ? "heart" : "heart-outline"} size={28} color={isFavorite ? "#ef4444" : "#cbd5e1"} />
            </View>
            <Text className="text-slate-400 text-xs">My List</Text>
          </TouchableOpacity>
        </View>

        {/* Info */}
        <View className="flex-row items-center space-x-3 mb-4">
          <Text className="text-yellow-400 font-bold">★ {movie.vote_average?.toFixed(1)}</Text>
          <Text className="text-slate-400">•</Text>
          <Text className="text-slate-400">{details.runtime} min</Text>
          <Text className="text-slate-400">•</Text>
          <Text className="text-slate-400">{movie.release_date?.substring(0,4)}</Text>
        </View>

        <View className="flex-row flex-wrap mb-4">
          {details.genres?.map((g: any) => (
            <View key={g.id} className="border border-slate-600 rounded-full px-3 py-1 mr-2 mb-2">
              <Text className="text-slate-300 text-xs">{g.name}</Text>
            </View>
          ))}
        </View>

        <Text className="text-white font-bold text-lg mb-2">About</Text>
        <Text className="text-slate-300 leading-6 mb-6">{movie.overview}</Text>

        {/* Cast & Crew */}
        {details.credits?.cast?.length > 0 && (
          <View className="mb-6">
            <Text className="text-white font-bold text-lg mb-4">Cast</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {details.credits.cast.slice(0, 10).map((actor: any) => (
                <View key={actor.id} className="items-center mr-4 w-20">
                  <Image 
                    source={{ uri: actor.profile_path ? `${tmdbImageBase}${actor.profile_path}` : 'https://i.pravatar.cc/150?img=12' }}
                    className="w-16 h-16 rounded-full mb-2 bg-slate-800"
                  />
                  <Text className="text-slate-300 text-xs text-center font-semibold" numberOfLines={1}>{actor.name}</Text>
                  <Text className="text-slate-500 text-xs text-center" numberOfLines={1}>{actor.character}</Text>
                </View>
              ))}
            </ScrollView>
          </View>
        )}

        {/* Reviews */}
        {details.reviews?.results?.length > 0 && (
          <View>
            <Text className="text-white font-bold text-lg mb-4">Comments</Text>
            {details.reviews.results.slice(0,3).map((review: any) => (
              <View key={review.id} className="mb-4 bg-slate-800 p-4 rounded-xl">
                <Text className="text-blue-400 font-bold mb-2">{review.author}</Text>
                <Text className="text-slate-300" numberOfLines={4}>{review.content}</Text>
              </View>
            ))}
          </View>
        )}
      </View>
    </ScrollView>
  );
};
