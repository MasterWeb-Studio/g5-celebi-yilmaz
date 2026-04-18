// Bu dosya scaffolder tarafından üretilir — elle düzenleme.
export const designTokens = {
  "colors": {
    "primary": "#1F4E46",
    "secondary": "#C9A96A",
    "accent": "#2A8F7F",
    "background": "#F7F5F0",
    "foreground": "#1A1F1D",
    "muted": "#6B6F6D",
    "border": "#E2DDD2"
  },
  "typography": {
    "headingFont": "Fraunces",
    "bodyFont": "Inter",
    "headingWeight": 600,
    "bodyWeight": 400,
    "scale": "normal"
  },
  "layout": {
    "style": "editorial",
    "radius": "sm",
    "density": "normal",
    "containerWidth": "normal"
  },
  "mood": [
    "refined",
    "trustworthy",
    "sophisticated",
    "timeless"
  ]
} as const;

export type DesignTokensShape = typeof designTokens;
