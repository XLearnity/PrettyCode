import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const DEFAULT_CODE = `// Welcome to PrettyCode!
// Paste your code here or drag and drop a file

function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

const result = fibonacci(10);
console.log(\`The 10th Fibonacci number is \${result}\`);`

interface EditorState {
  code: string
  language: string
  setCode: (code: string) => void
  setLanguage: (language: string) => void
}

export const useEditorStore = create<EditorState>()(
  persist(
    (set) => ({
      code: DEFAULT_CODE,
      language: 'javascript',
      setCode: (code) => set({ code }),
      setLanguage: (language) => set({ language }),
    }),
    { name: 'prettycode-editor' }
  )
)
