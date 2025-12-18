export type RootStackParamList = {
  Main: undefined;
  Playground: { componentId: string; presetId?: string };
  PresetDetail: { presetId: string };
  Fullscreen: { componentId: string };
};

export type MainTabParamList = {
  Components: undefined;
  Presets: undefined;
  Animations: undefined;
  Settings: undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
