export interface CardState {
  headline: string;
  category: string;
  body: string;
  image: string;
  footer: string;
  logo?: string;
  showBulletPoints: boolean;
  bulletPoints: string[];
  // CSS Customization properties
  primaryColor: string;
  accentColor: string;
  headlineSize: number;
  bodySize: number;
  cardBg: string;
  overlayOpacity: number;
  customCss?: string;
}

export interface AIGenerationResponse {
  headline: string;
  body: string;
  bulletPoints: string[];
  category: string;
}