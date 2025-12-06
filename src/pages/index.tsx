import { useState } from 'react';
import { useEmotion } from '../context/EmotionContext';
import { format } from 'date-fns';
import { uk } from 'date-fns/locale';
import Head from 'next/head';

export default function Home() {
  const { emotions, records, addRecord } = useEmotion();
  const [selectedEmotion, setSelectedEmotion] = useState<string | null>(null);
  const [note, setNote] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEmotion) return;

    addRecord({
      emotionId: selectedEmotion,
      note,
      intensity: 3, // За замовчуванням
    });

    // Скидання форми
    setSelectedEmotion(null);
    setNote('');
  };

  return (
    <div className="space-y-8">
      <Head>
        <title>Мій щоденник емоцій</title>
        <meta name="description" content="Відстежуйте свої емоції щодня" />
      </Head>

      <section className="card">
        <h2 className="text-xl font-semibold mb-4">Як ви себе почуваєте сьогодні?</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="emoji-grid">
            {emotions.map((emotion) => (
              <button
                key={emotion.id}
                type="button"
                className={`emoji-button ${selectedEmotion === emotion.id ? 'selected' : ''}`}
                onClick={() => setSelectedEmotion(emotion.id)}
                style={{ backgroundColor: `${emotion.color}40` }}
              >
                <span className="emoji" role="img" aria-label={emotion.label}>
                  {emotion.emoji}
                </span>
                <span className="label">{emotion.label}</span>
              </button>
            ))}
          </div>

          <div>
            <label htmlFor="note" className="block text-sm font-medium text-gray-700 mb-1">
              Додаткові нотатки (необов'язково)
            </label>
            <textarea
              id="note"
              className="textarea"
              rows={3}
              placeholder="Опишіть, що ви відчуваєте..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary w-full"
            disabled={!selectedEmotion}
          >
            Зберегти
          </button>
        </form>
      </section>

      <section className="card">
        <h2 className="text-xl font-semibold mb-4">Останні записи</h2>
        {records.length === 0 ? (
          <p className="text-gray-500">Ще немає записів. Додайте свій перший запис!</p>
        ) : (
          <div className="space-y-4">
            {records.slice(0, 5).map((record) => {
              const emotion = emotions.find(e => e.id === record.emotionId);
              return (
                <div key={record.id} className="p-4 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{emotion?.emoji}</span>
                    <div>
                      <div className="font-medium">{emotion?.label}</div>
                      <div className="text-sm text-gray-500">
                        {format(new Date(record.createdAt), 'd MMMM yyyy, HH:mm', { locale: uk })}
                      </div>
                    </div>
                  </div>
                  {record.note && (
                    <p className="mt-2 text-gray-700">{record.note}</p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
