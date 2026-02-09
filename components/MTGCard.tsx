
import React from 'react';
import { MTGCardData, CardColor, CardRarity } from '../types';
// Fix: Import ManaSymbol along with parseManaSymbols to resolve the missing reference in the oracle text mapping.
import { parseManaSymbols, ManaSymbol } from './ManaSymbol';

interface MTGCardProps {
  data: MTGCardData;
  imageUrl: string | null;
}

export const MTGCard: React.FC<MTGCardProps> = ({ data, imageUrl }) => {
  const getFrameColor = () => {
    switch (data.primaryColor) {
      case CardColor.WHITE: return 'bg-zinc-200 border-zinc-400';
      case CardColor.BLUE: return 'bg-blue-900 border-blue-700';
      case CardColor.BLACK: return 'bg-zinc-900 border-zinc-800';
      case CardColor.RED: return 'bg-red-900 border-red-700';
      case CardColor.GREEN: return 'bg-green-900 border-green-700';
      case CardColor.ARTIFACT: return 'bg-zinc-400 border-zinc-500';
      case CardColor.MULTICOLOR: return 'bg-amber-600 border-amber-500';
      default: return 'bg-zinc-800 border-zinc-700';
    }
  };

  const getRaritySymbolColor = () => {
    switch (data.rarity) {
      case CardRarity.COMMON: return 'text-zinc-100';
      case CardRarity.UNCOMMON: return 'text-zinc-400';
      case CardRarity.RARE: return 'text-amber-500';
      case CardRarity.MYTHIC: return 'text-orange-600';
      default: return 'text-zinc-100';
    }
  };

  return (
    <div className={`relative w-[350px] h-[490px] rounded-[18px] p-4 ${getFrameColor()} mtg-card-shadow flex flex-col gap-2 border-[6px] transition-all duration-500`}>
      {/* Name and Mana Cost */}
      <div className="flex justify-between items-center bg-zinc-100/10 backdrop-blur-sm rounded-sm px-2 py-1 border border-white/20 shadow-sm">
        <h2 className="font-beleren text-lg text-white truncate">{data.name}</h2>
        <div className="flex gap-0.5">{parseManaSymbols(data.manaCost)}</div>
      </div>

      {/* Art Frame */}
      <div className="flex-1 bg-zinc-800 border-2 border-zinc-700 shadow-inner overflow-hidden relative">
        {imageUrl ? (
          <img src={imageUrl} alt={data.artPrompt} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-zinc-500 italic text-sm text-center px-4">
            Forging magical visual essence...
          </div>
        )}
      </div>

      {/* Type Line */}
      <div className="flex justify-between items-center bg-zinc-100/10 backdrop-blur-sm rounded-sm px-2 py-1 border border-white/20 shadow-sm">
        <span className="font-beleren text-sm text-white">{data.typeLine}</span>
        <span className={`text-xl font-bold ${getRaritySymbolColor()}`}>◈</span>
      </div>

      {/* Text Box */}
      <div className="h-[140px] bg-zinc-100/90 rounded-sm p-3 text-zinc-900 border border-zinc-400 shadow-inner flex flex-col gap-2 overflow-y-auto">
        <p className="font-muli text-[13px] leading-snug whitespace-pre-line">
           {data.oracleText.split(/(\{.*?\})/).map((part, i) => 
             part.startsWith('{') ? <ManaSymbol key={i} symbol={part} /> : part
           )}
        </p>
        {data.flavorText && (
          <p className="font-crimson italic text-[12px] mt-auto pt-1 border-t border-zinc-300">
            {data.flavorText}
          </p>
        )}
      </div>

      {/* Bottom Footer (Artist and Power/Toughness) */}
      <div className="flex justify-between items-center text-[10px] text-zinc-100/80 px-1 font-muli uppercase tracking-wider">
        <span className="max-w-[70%] truncate">Illus. {data.artistName}</span>
        {data.power && data.toughness && (
          <div className="bg-zinc-100/20 px-3 py-1 rounded-sm border border-white/20 font-beleren text-base text-white">
            {data.power}/{data.toughness}
          </div>
        )}
      </div>
    </div>
  );
};
