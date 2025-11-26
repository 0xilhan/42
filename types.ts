export interface NavItem {
  label: string;
  path: string;
}

export interface ResearchCard {
  id: string;
  title: string;
  thumbnail: string;
  tweetUrl: string;
}

export interface TimelineEvent {
  date: string;
  title: string;
  description: string;
  type: 'milestone' | 'hack' | 'launch';
}

export interface FeatureComparison {
  feature: string;
  traditional: string;
  alkimiya: string;
}