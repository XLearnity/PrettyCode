import { useRef, useState } from 'react'
import { Toolbar } from './components/Toolbar/Toolbar'
import { EditorContainer } from './components/Editor/EditorContainer'
import { ThemeEditor } from './components/Panels/ThemeEditor'
import { Plus } from 'lucide-react'

function App() {
  const editorRef = useRef<HTMLDivElement>(null)
  const [showThemeEditor, setShowThemeEditor] = useState(false)

  return (
    <div className="min-h-screen flex flex-col bg-dark-900">
      <Toolbar getElement={() => editorRef.current} />

      <div className="flex-1 flex items-center justify-center p-8 relative">
        <EditorContainer ref={editorRef} />

        <button
          onClick={() => setShowThemeEditor(true)}
          className="fixed bottom-6 right-6 flex items-center gap-2 px-4 py-2 rounded-full bg-dark-700 hover:bg-dark-600 text-dark-200 text-sm transition-colors border border-dark-600 shadow-lg"
        >
          <Plus className="w-4 h-4" />
          Custom Theme
        </button>

        {showThemeEditor && (
          <div className="fixed bottom-16 right-6 z-50">
            <ThemeEditor onClose={() => setShowThemeEditor(false)} />
          </div>
        )}
      </div>
    </div>
  )
}

export default App
