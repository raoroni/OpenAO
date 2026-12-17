import React from 'react';
import { useEditor } from '../../context/EditorContext';
import { TilePalette } from './TilePalette';

export const EditorOverlay: React.FC = () => {
  const { 
    isEditMode, toggleEditMode, selectedTool, setTool, 
    showGrid, toggleGrid, showBlocked, toggleBlocked,
    undo, redo
  } = useEditor();

  if (!isEditMode) return (
    <button 
      className="fixed top-4 left-4 bg-blue-600 text-white p-2 rounded shadow-lg z-50"
      onClick={toggleEditMode}
    >
      🛠️ Open Editor
    </button>
  );

  const handlePublish = () => {
    const playerCount = 0; // This would come from a game state hook
    const confirmMsg = `Are you sure? There are ${playerCount} players currently on this map.`;
    if (window.confirm(confirmMsg)) {
      console.log("Publishing map changes...");
      // API call to save map
    }
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-50 flex flex-col">
      {/* Top Bar */}
      <div className="bg-gray-900/90 text-white p-4 flex items-center justify-between pointer-events-auto border-b border-yellow-500">
        <div className="flex items-center gap-4">
          <span className="text-yellow-500 font-bold animate-pulse">EDIT MODE</span>
          <div className="flex bg-gray-800 rounded p-1">
            {(['brush', 'rect', 'npc', 'object', 'exit'] as const).map(t => (
              <button
                key={t}
                onClick={() => setTool(t)}
                className={`px-3 py-1 rounded ${selectedTool === t ? 'bg-blue-600' : 'hover:bg-gray-700'}`}
              >
                {t.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button onClick={undo} className="p-2 bg-gray-700 rounded">Undo (Ctrl+Z)</button>
          <button onClick={redo} className="p-2 bg-gray-700 rounded">Redo (Ctrl+Y)</button>
          <button onClick={toggleGrid} className={`p-2 rounded ${showGrid ? 'bg-green-600' : 'bg-gray-700'}`}>Grid</button>
          <button onClick={toggleBlocked} className={`p-2 rounded ${showBlocked ? 'bg-red-600' : 'bg-gray-700'}`}>Blocks</button>
          <button onClick={handlePublish} className="p-2 bg-yellow-600 rounded font-bold">PUBLISH</button>
          <button onClick={toggleEditMode} className="p-2 bg-red-600 rounded">Exit</button>
        </div>
      </div>

      {/* Side Palette */}
      <div className="flex-1 flex justify-end p-4">
        <div className="w-64 bg-gray-900/90 pointer-events-auto rounded-lg border border-gray-700 overflow-hidden flex flex-col">
          <TilePalette />
        </div>
      </div>
    </div>
  );
};
