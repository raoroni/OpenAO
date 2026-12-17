import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

type Tool = 'brush' | 'npc' | 'object' | 'exit' | 'rect';

interface EditorState {
  isEditMode: boolean;
  selectedTool: Tool;
  selectedTileId: number | string | null;
  showGrid: boolean;
  showBlocked: boolean;
  history: any[];
  redoStack: any[];
}

interface EditorContextType extends EditorState {
  toggleEditMode: () => void;
  setTool: (tool: Tool) => void;
  setSelectedTile: (id: number | string | null) => void;
  toggleGrid: () => void;
  toggleBlocked: () => void;
  pushHistory: (action: any) => void;
  undo: () => void;
  redo: () => void;
}

const EditorContext = createContext<EditorContextType | undefined>(undefined);

export const EditorProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<EditorState>({
    isEditMode: false,
    selectedTool: 'brush',
    selectedTileId: null,
    showGrid: true,
    showBlocked: false,
    history: [],
    redoStack: [],
  });

  const toggleEditMode = () => setState(s => ({ ...s, isEditMode: !s.isEditMode }));
  const setTool = (selectedTool: Tool) => setState(s => ({ ...s, selectedTool }));
  const setSelectedTile = (selectedTileId: number | string | null) => setState(s => ({ ...s, selectedTileId }));
  const toggleGrid = () => setState(s => ({ ...s, showGrid: !s.showGrid }));
  const toggleBlocked = () => setState(s => ({ ...s, showBlocked: !s.showBlocked }));

  const pushHistory = (action: any) => {
    setState(s => ({
      ...s,
      history: [...s.history, action],
      redoStack: []
    }));
  };

  const undo = useCallback(() => {
    setState(s => {
      if (s.history.length === 0) return s;
      const lastAction = s.history[s.history.length - 1];
      return {
        ...s,
        history: s.history.slice(0, -1),
        redoStack: [...s.redoStack, lastAction]
      };
    });
  }, []);

  const redo = useCallback(() => {
    setState(s => {
      if (s.redoStack.length === 0) return s;
      const nextAction = s.redoStack[s.redoStack.length - 1];
      return {
        ...s,
        redoStack: s.redoStack.slice(0, -1),
        history: [...s.history, nextAction]
      };
    });
  }, []);

  return (
    <EditorContext.Provider value={{ 
      ...state, toggleEditMode, setTool, setSelectedTile, 
      toggleGrid, toggleBlocked, pushHistory, undo, redo 
    }}>
      {children}
    </EditorContext.Provider>
  );
};

export const useEditor = () => {
  const context = useContext(EditorContext);
  if (!context) throw new Error('useEditor must be used within EditorProvider');
  return context;
};
