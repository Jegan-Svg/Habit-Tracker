import { CompositeScreenProps } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}

export type RootStackParamList = {
  '(tabs)': undefined;
  '(auth)': undefined;
  '(screens)': undefined;
  'add-habit': undefined; // This is the route for the add-habit screen
  'habit-details': { id: string }; // Assuming habit-details takes an id
  'calendar': undefined;
  'settings': undefined;
  'achievements': undefined;
  // Add other routes here as needed
};

export type RootStackScreenProps<Screen extends keyof RootStackParamList> = NativeStackScreenProps<
  RootStackParamList,
  Screen
>;

export type HomeTabScreenProps<Screen extends keyof RootStackParamList> = CompositeScreenProps<
  BottomTabScreenProps<RootStackParamList, '(tabs)'>,
  RootStackScreenProps<Screen>
>;

// Add other navigation types as needed for specific navigators
