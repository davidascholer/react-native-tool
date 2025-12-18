import { ViewComponent } from './ViewComponent';
import { TextComponent } from './TextComponent';
import { ImageComponent } from './ImageComponent';
import { ComponentSchema } from '../../types';

export const CORE_COMPONENTS: Record<string, ComponentSchema> = {
  View: ViewComponent,
  Text: TextComponent,
  Image: ImageComponent,
  // More core components will be added here
};

export * from './ViewComponent';
export * from './TextComponent';
export * from './ImageComponent';
