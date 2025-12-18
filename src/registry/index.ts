import { ViewComponent, TextComponent, ImageComponent } from './components/core/CoreComponents';
import { ButtonComponent, TextInputComponent, ScrollViewComponent, FlatListComponent } from './components/core/CoreComponents2';
import type { ComponentSchema } from './types';

export const COMPONENT_REGISTRY: ComponentSchema[] = [
  ViewComponent,
  TextComponent,
  ImageComponent,
  ButtonComponent,
  TextInputComponent,
  ScrollViewComponent,
  FlatListComponent,
];
