export interface ThemeColors {
  background: string;
  text: string;
  variable: string;
  attribute: string;
  definition: string;
  keyword: string;
  operator: string;
  property: string;
  number: string;
  string: string;
  comment: string;
  meta: string;
}

export interface Theme {
  id: string;
  name: string;
  colors: ThemeColors;
  isPaid?: boolean;
  purchaseUrl?: string;
}

export interface CustomTheme extends Theme {
  basePreset: string;
  isCustom: true;
}
