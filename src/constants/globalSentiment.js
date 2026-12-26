export const GLOBAL_SENTIMENT_HEADER = {
  title: "Global Sentiment",
  subtitle: "Real-time, cross-regional sentiment across Web2 and Web3 communities, showing how people are thinking, what they support and what they oppose.",
  lastUpdatedLabel: "Last updated: Just now",
  filterLabel: "Filter",
};


export const SOCIAL_STAT_ILLUSTRATIONS = {
  "positive": "thumb-up",
  "neutral": "chat-dots",
  "negative": "thumb-down",
  engagement: "users",
  "unique-authors": "user",
};

export const SOCIAL_STATS = [

  {
    id: "positive",
    label: "Positive",
    value: "62.4%",
    delta: "5.8%",
    trend: "up",
    tone: "verify",
    sparkline: [37, 34, 49, 48, 51, 52, 61, 52, 61, 56, 62, 66, 61, 59, 68, 75, 75, 74],
  },
  {
    id: "neutral",
    label: "Neutral",
    value: "25.1%",
    delta: "1.3%",
    trend: "up",
    tone: "muted",
    sparklineTone: "neutral",
    sparkline: [52, 45, 46, 49, 57, 47, 47, 47, 46, 51, 56, 60, 53, 54, 53, 54, 62, 59],
  },
  {
    id: "negative",
    label: "Negative",
    value: "12.5%",
    delta: "2.1%",
    trend: "down",
    tone: "danger",
    deltaTone: "danger",
    sparkline: [39, 36, 54, 53, 56, 43, 51, 61, 54, 64, 46, 66, 45, 54, 46, 66, 64, 71],
  },
  {
    id: "signals-sampled",
    label: "Signals Sampled",
    value: "1.92M",
    delta: "18.3%",
    trend: "up",
    tone: "purple",
    sparkline: [41, 47, 41, 53, 51, 45, 60, 51, 50, 50, 61, 58, 75, 78, 66, 67, 78, 73],
  },
  {
    id: "regions-covered",
    label: "Regions Covered",
    value: "98.7K",
    delta: "12.2%",
    trend: "up",
    tone: "blue",
    sparkline: [41, 48, 40, 45, 56, 50, 51, 63, 64, 67, 66, 63, 70, 75, 74, 69, 72, 76],
  },
];

export const SOCIAL_STAT_CAPTION = "vs yesterday";