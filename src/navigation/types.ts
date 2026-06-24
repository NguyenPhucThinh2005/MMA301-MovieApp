import { NavigatorScreenParams } from '@react-navigation/native';
import { Movie } from '../services/api';

export type BottomTabParamList = {
  Home: undefined;
  Explore: undefined;
  LiveTV: undefined;
  MyList: undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  Tabs: NavigatorScreenParams<BottomTabParamList>;
  MovieDetail: { movie: Movie };
};
