export interface Emotion {
  id: string;
  emoji: string;
  label: string;
  color: string;
}

export interface EmotionRecord {
  id: string;
  emotionId: string;
  note: string;
  createdAt: string; // ISO string
  intensity?: number; // 1-5, опційно
  tags?: string[]; // опційні теги
}
