import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Emotion, EmotionRecord } from '../types/emotion';

interface EmotionContextType {
  emotions: Emotion[];
  records: EmotionRecord[];
  addRecord: (record: Omit<EmotionRecord, 'id' | 'createdAt'>) => void;
  deleteRecord: (id: string) => void;
}

const EmotionContext = createContext<EmotionContextType | undefined>(undefined);

export const useEmotion = () => {
  const context = useContext(EmotionContext);
  if (!context) {
    throw new Error('useEmotion must be used within an EmotionProvider');
  }
  return context;
};

export const EmotionProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [emotions] = useState<Emotion[]>([
    { id: 'happy', emoji: '😊', label: 'Щастя', color: '#FDE68A' },
    { id: 'sad', emoji: '😢', label: 'Сум', color: '#93C5FD' },
    { id: 'angry', emoji: '😠', label: 'Злість', color: '#FCA5A5' },
    { id: 'anxious', emoji: '😨', label: 'Тривога', color: '#C4B5FD' },
    { id: 'excited', emoji: '🤩', label: 'Радість', color: '#FCD34D' },
    { id: 'tired', emoji: '😴', label: 'Втома', color: '#A5B4FC' },
    { id: 'neutral', emoji: '😐', label: 'Нейтрально', color: '#D1D5DB' },
  ]);

  const [records, setRecords] = useState<EmotionRecord[]>([]);

  // Завантаження даних з localStorage при завантаженні
  useEffect(() => {
    const savedRecords = localStorage.getItem('emotionRecords');
    if (savedRecords) {
      try {
        setRecords(JSON.parse(savedRecords));
      } catch (error) {
        console.error('Помилка при завантаженні записів:', error);
      }
    }
  }, []);

  // Збереження даних у localStorage при зміні
  useEffect(() => {
    if (records.length > 0 || localStorage.getItem('emotionRecords')) {
      localStorage.setItem('emotionRecords', JSON.stringify(records));
    }
  }, [records]);

  const addRecord = (record: Omit<EmotionRecord, 'id' | 'createdAt'>) => {
    const newRecord: EmotionRecord = {
      ...record,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    setRecords(prev => [newRecord, ...prev]);
  };

  const deleteRecord = (id: string) => {
    setRecords(prev => prev.filter(record => record.id !== id));
  };

  return (
    <EmotionContext.Provider value={{ emotions, records, addRecord, deleteRecord }}>
      {children}
    </EmotionContext.Provider>
  );
};
