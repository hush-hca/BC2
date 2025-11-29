import React, { useState } from 'react';
import { generateBaseCardVideo } from '../services/geminiService';
import { GenerationStatus } from '../types';
import { Loader2, X, Sparkles } from 'lucide-react';

interface VideoGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const VideoGeneratorModal: React.FC<VideoGeneratorModalProps> = ({ isOpen, onClose }) => {
  const [status, setStatus] = useState<GenerationStatus>(GenerationStatus.IDLE);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [prompt, setPrompt] = useState("A futuristic glass identity card floating in a deep blue void, cinematic lighting, 8k, glassmorphism style.");
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleGenerate = async () => {
    try {
      setStatus(GenerationStatus.GENERATING);
      setError(null);
      const uri = await generateBaseCardVideo(prompt);
      setVideoUrl(uri);
      setStatus(GenerationStatus.COMPLETED);
    } catch (e: any) {
      console.error(e);
      setError(e.message || "Something went wrong.");
      setStatus(GenerationStatus.ERROR);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-[#0b1221] border border-blue-500/30 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl">
        <div className="flex justify-between items-center p-4 border-b border-blue-500/20">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-blue-400" />
            Mint Your BaseCard Video
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          {status === GenerationStatus.IDLE || status === GenerationStatus.ERROR ? (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Prompt (Powered by Gemini Veo)
                </label>
                <textarea
                  className="w-full bg-[#050a18] border border-blue-500/30 rounded-lg p-3 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none h-32"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                />
              </div>
              {error && (
                <div className="text-red-400 text-sm bg-red-900/20 p-3 rounded-lg border border-red-900/50">
                  {error}
                </div>
              )}
              <button
                onClick={handleGenerate}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 px-4 rounded-lg transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)]"
              >
                Generate Video
              </button>
              <div className="text-xs text-gray-500 text-center mt-2">
                 Uses Gemini Veo. Requires a paid API key via Google AI Studio.
                 <br />
                 <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noreferrer" className="underline hover:text-blue-400">Billing Info</a>
              </div>
            </>
          ) : status === GenerationStatus.GENERATING ? (
            <div className="flex flex-col items-center justify-center py-12 space-y-4">
              <Loader2 className="w-12 h-12 text-blue-500 animate-spin" />
              <p className="text-blue-200 animate-pulse">Dreaming up your card...</p>
              <p className="text-xs text-gray-500">This may take a minute.</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="relative aspect-video rounded-lg overflow-hidden border border-blue-500/30 bg-black">
                {videoUrl && (
                  <video
                    src={videoUrl}
                    controls
                    autoPlay
                    loop
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
              <button
                onClick={() => setStatus(GenerationStatus.IDLE)}
                className="w-full bg-gray-800 hover:bg-gray-700 text-white font-medium py-3 px-4 rounded-lg transition-colors border border-gray-700"
              >
                Generate Another
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VideoGeneratorModal;