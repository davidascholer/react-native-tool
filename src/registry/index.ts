import { ViewComponent, TextComponent, ImageComponent } from './components/core/CoreComponents';
import { ButtonComponent, TextInputComponent, ScrollViewComponent, FlatListComponent } from './components/core/CoreComponents2';
import { TouchableOpacityComponent, ActivityIndicatorComponent, ModalComponent, SwitchComponent } from './components/core/CoreComponents3';
import type { ComponentSchema } from './types';

export const COMPONENT_REGISTRY: ComponentSchema[] = [
  // Basic components
  ViewComponent,
  TextComponent,
  ImageComponent,
  
  // Input components
  ButtonComponent,
  TextInputComponent,
  TouchableOpacityComponent,
  SwitchComponent,
  
  // Layout components
  ScrollViewComponent,
  FlatListComponent,
  
  // Feedback components
  ActivityIndicatorComponent,
  
  // Overlay components
  ModalComponent,
];
