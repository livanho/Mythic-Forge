
import React from 'react';

interface ManaSymbolProps {
  symbol: string;
}

export const ManaSymbol: React.FC<ManaSymbolProps> = ({ symbol }) => {
  const cleanSymbol = symbol.replace(/[{}]/g, '');
  
  const getColors = () => {
    switch (cleanSymbol.toUpperCase()) {
      case 'W': return 'bg-zinc-100 text-zinc-900 border-zinc-400';
      case 'U': return 'bg-blue-600 text-white border-blue-800';
      case 'B': return 'bg-zinc-800 text-zinc-200 border-black';
      case 'R': return 'bg-red-600 text-white border-red-800';
      case 'G': return 'bg-green-700 text-white border-green-900';
      default: return 'bg-zinc-400 text-zinc-900 border-zinc-600';
    }
  };

  return (
    <span className={`mana-symbol border ${getColors()} font-bold shadow-inner inline-flex items-center justify-center rounded-full leading-none`}>
      {cleanSymbol}
    </span>
  );
};

export const parseManaSymbols = (text: string) => {
  const symbols = text.match(/\{[^}]+\}/g) || [];
  return symbols.map((s, i) => <ManaSymbol key={i} symbol={s} />);
};
