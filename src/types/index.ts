export type Handbag = {
  id: string;
  handbagName: string;
  cost: number;
  category: string;
  color: string[];
  gender: boolean;
  uri: string;
  brand: string;
  percentOff: number;
};

export type Feedback = {
  id: string;
  rating: number;
  author: string;
  comment: string;
};

export type RootStackParamList = {
  MainTabs: undefined;
  Detail: { handbagId: string };
};

export type MainTabParamList = {
  Home: undefined;
  Favorites: undefined;
  Profile: undefined;
};
