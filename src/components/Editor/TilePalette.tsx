import React, { ChangeEvent } from 'react';
import { useEditor } from '../../context/EditorContext';

export const TilePalette: React.FC = () => {
  const { setSelectedTile, selectedTileId } = useEditor();

  // Mock data - in production this comes from gameData.ts
  const tiles = Array.from({ length: 20 }, (_, i) => ({ id: i + 1, url: `/assets/tiles/${i + 1}.png` }));

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setSelectedTile(url); // Use blob URL as temporary brush
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-3 border-b border-gray-700">
        <h3 className="text-sm font-bold text-gray-400 mb-2">TILE PALETTE</h3>
        <input 
          type="file" 
          accept="image/png" 
          onChange={handleFileUpload}
          className="text-xs text-gray-400 block w-full file:mr-4 file:py-1 file:px-2 file:rounded file:border-0 file:text-xs file:bg-blue-600 file:text-white"
        />
      </div>
      <div className="flex-1 overflow-y-auto p-2 grid grid-cols-3 gap-2">
        {tiles.map(tile => (
          <button
            key={tile.id}
            onClick={() => setSelectedTile(tile.id)}
            className={`aspect-square border-2 rounded bg-black/50 overflow-hidden ${selectedTileId === tile.id ? 'border-yellow-500' : 'border-transparent'}`}
          >
            <img src={tile.url} alt={`tile-${tile.id}`} className="w-full h-full object-contain" />
          </button>
        ))}
      </div>
    </div>
  );
};
