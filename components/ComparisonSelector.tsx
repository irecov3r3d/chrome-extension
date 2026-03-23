import { Play, Pause, Check } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import type { ComparisonResult, ComparisonGeneration } from '@/app/page';

interface ComparisonSelectorProps {
  comparison: ComparisonResult;
  onSelect: (generation: ComparisonGeneration) => void;
  onCancel: () => void;
}

export default function ComparisonSelector({ comparison, onSelect, onCancel }: ComparisonSelectorProps) {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const audioRefs = useRef<{ [key: string]: HTMLAudioElement }>({});

  const handlePlayPause = (id: string, url: string) => {
    if (playingId === id) {
      audioRefs.current[id]?.pause();
      setPlayingId(null);
    } else {
      // Pause current
      if (playingId && audioRefs.current[playingId]) {
        audioRefs.current[playingId].pause();
      }
      // Play new
      if (audioRefs.current[id]) {
        audioRefs.current[id].play();
      }
      setPlayingId(id);
    }
  };

  return (
    <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
      <h2 className="text-2xl font-bold text-white mb-2">Select Best Generation</h2>
      <p className="text-gray-400 mb-6">
        Listen to the different AI models and choose your favorite.
      </p>

      <div className="space-y-4 mb-6">
        {comparison.generations.map((gen, index) => (
          <div
            key={gen.id}
            className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
              comparison.bestGeneration === gen.id
                ? 'bg-purple-500/10 border-purple-500/50'
                : 'bg-black/30 border-white/10 hover:border-white/20'
            }`}
          >
            <div className="flex items-center gap-4">
              <button
                onClick={() => handlePlayPause(gen.id, gen.audioUrl)}
                className="p-3 bg-purple-500 hover:bg-purple-600 rounded-full transition-colors"
              >
                {playingId === gen.id ? (
                  <Pause className="w-5 h-5 text-white" fill="white" />
                ) : (
                  <Play className="w-5 h-5 text-white" fill="white" />
                )}
              </button>
              <div>
                <h3 className="text-white font-medium flex items-center gap-2">
                  Option {index + 1}: {gen.modelName}
                  {comparison.bestGeneration === gen.id && (
                    <span className="text-xs bg-purple-500 text-white px-2 py-0.5 rounded-full">Recommended</span>
                  )}
                </h3>
                <p className="text-sm text-gray-400">
                  Quality Score: {(gen.metrics.overallScore * 100).toFixed(0)}%
                </p>
              </div>
            </div>

            <button
              onClick={() => onSelect(gen)}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg flex items-center gap-2 transition-colors"
            >
              <Check className="w-4 h-4" />
              Select
            </button>

            <audio
              ref={(el) => {
                if (el) audioRefs.current[gen.id] = el;
              }}
              src={gen.audioUrl}
              onEnded={() => setPlayingId(null)}
            />
          </div>
        ))}
      </div>

      <div className="flex justify-end">
        <button
           onClick={onCancel}
           className="px-6 py-2 border border-white/20 text-white rounded-lg hover:bg-white/10 transition-colors"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
