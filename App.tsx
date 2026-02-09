
import React, { useState } from 'react';
import { AppState, MTGCardData } from './types';
import { generateCardData, generateCardArt } from './services/geminiService';
import { MTGCard } from './components/MTGCard';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    isGenerating: false,
    error: null,
    generatedCard: null,
    imageUrl: null,
  });
  const [themeInput, setThemeInput] = useState('');

  const handleGenerate = async () => {
    if (!themeInput.trim()) return;

    setState(prev => ({ ...prev, isGenerating: true, error: null, generatedCard: null, imageUrl: null }));

    try {
      // Step 1: Generate Card Data
      const cardData = await generateCardData(themeInput);
      setState(prev => ({ ...prev, generatedCard: cardData }));

      // Step 2: Generate Card Art
      const artUrl = await generateCardArt(cardData.artPrompt);
      setState(prev => ({ ...prev, imageUrl: artUrl, isGenerating: false }));
    } catch (err: any) {
      console.error("Generation Error:", err);
      let errorMessage = "An error occurred during card creation.";
      
      if (err.message) {
        errorMessage = err.message;
      }
      
      setState(prev => ({ ...prev, error: errorMessage, isGenerating: false }));
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 max-w-5xl mx-auto space-y-12">
      {/* Header */}
      <header className="text-center space-y-4">
        <h1 className="text-6xl font-beleren bg-gradient-to-r from-amber-200 via-amber-500 to-amber-200 bg-clip-text text-transparent drop-shadow-lg">
          MYTHIC FORGE
        </h1>
        <p className="text-zinc-400 font-muli tracking-widest uppercase text-sm">
          Channel ancient energies to craft unique cards
        </p>
      </header>

      {/* Main Interaction Area */}
      <main className="w-full flex flex-col lg:flex-row items-center justify-center gap-12">
        
        {/* Input Controls */}
        <section className="w-full max-w-md space-y-8">
          <div className="bg-zinc-800/50 backdrop-blur-md p-8 rounded-2xl border border-zinc-700/50 shadow-2xl space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-amber-500 uppercase tracking-tighter">Theme or Concept</label>
              <textarea
                value={themeInput}
                onChange={(e) => setThemeInput(e.target.value)}
                placeholder="A cosmic owl that devours dreams..."
                className="w-full h-32 bg-zinc-900/80 border border-zinc-700 rounded-xl p-4 text-zinc-100 placeholder:text-zinc-600 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all resize-none"
                disabled={state.isGenerating}
              />
            </div>

            <div className="space-y-4">
              <button
                onClick={handleGenerate}
                disabled={state.isGenerating || !themeInput.trim()}
                className="w-full py-4 bg-gradient-to-br from-amber-600 to-amber-800 hover:from-amber-500 hover:to-amber-700 disabled:from-zinc-700 disabled:to-zinc-800 text-white font-bold rounded-xl transition-all shadow-lg active:scale-95 relative overflow-hidden group"
              >
                {state.isGenerating ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Forging...
                  </span>
                ) : (
                  "Cast Spell"
                )}
                <div className="absolute inset-0 bg-white/10 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
              </button>
            </div>

            {state.error && (
              <div className="text-red-400 text-xs text-center p-3 bg-red-900/20 rounded-lg border border-red-500/30">
                {state.error}
              </div>
            )}
          </div>
          
          <div className="hidden lg:block">
            <p className="text-zinc-500 text-xs italic text-center">
              "Every spark has a beginning. Every hero, a forge."
            </p>
          </div>
        </section>

        {/* Card Display Area */}
        <section className="flex flex-col items-center justify-center min-h-[500px] w-full max-w-sm">
          {state.generatedCard ? (
            <MTGCard data={state.generatedCard} imageUrl={state.imageUrl} />
          ) : (
            <div className="w-[350px] h-[490px] border-4 border-dashed border-zinc-800 rounded-[18px] flex flex-col items-center justify-center text-zinc-700 p-8 text-center space-y-4">
              <div className="w-16 h-16 rounded-full border-4 border-zinc-800 flex items-center justify-center">
                <span className="text-3xl">✧</span>
              </div>
              <p className="font-muli text-sm">Enter a theme and cast your spell to manifest a new card in the multiverse.</p>
            </div>
          )}
        </section>
      </main>

      {/* Footer Branding */}
      <footer className="w-full pt-12 border-t border-zinc-800 text-center pb-8 space-y-4">
        <div className="flex justify-center gap-6 text-zinc-500 text-xs uppercase tracking-widest font-bold">
          <span>Gemini AI Engine</span>
          <span>Visual Synthesis</span>
          <span>Mythic Forge 1.2</span>
        </div>
        <p className="text-[10px] text-zinc-600 max-w-2xl mx-auto">
          Not affiliated with Wizards of the Coast LLC. All card mechanics and layouts are generated for creative demonstration purposes.
        </p>
      </footer>
    </div>
  );
};

export default App;
