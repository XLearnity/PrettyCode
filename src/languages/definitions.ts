export interface LanguageDefinition {
  id: string
  name: string
  extensions: string[]
  aliases: string[]
  loader: () => Promise<{ default?: unknown; [key: string]: unknown }>
}

export const languages: LanguageDefinition[] = [
  {
    id: 'javascript',
    name: 'JavaScript',
    extensions: ['.js', '.jsx', '.mjs'],
    aliases: ['js', 'node'],
    loader: () => import('@codemirror/lang-javascript'),
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    extensions: ['.ts', '.tsx'],
    aliases: ['ts'],
    loader: () => import('@codemirror/lang-javascript'),
  },
  {
    id: 'python',
    name: 'Python',
    extensions: ['.py', '.pyw'],
    aliases: ['py'],
    loader: () => import('@codemirror/lang-python'),
  },
  {
    id: 'java',
    name: 'Java',
    extensions: ['.java'],
    aliases: [],
    loader: () => import('@codemirror/lang-java'),
  },
  {
    id: 'cpp',
    name: 'C/C++',
    extensions: ['.c', '.cpp', '.h', '.hpp', '.cc'],
    aliases: ['c', 'c++'],
    loader: () => import('@codemirror/lang-cpp'),
  },
  {
    id: 'html',
    name: 'HTML',
    extensions: ['.html', '.htm'],
    aliases: ['htm'],
    loader: () => import('@codemirror/lang-html'),
  },
  {
    id: 'css',
    name: 'CSS',
    extensions: ['.css'],
    aliases: [],
    loader: () => import('@codemirror/lang-css'),
  },
  {
    id: 'json',
    name: 'JSON',
    extensions: ['.json'],
    aliases: [],
    loader: () => import('@codemirror/lang-json'),
  },
  {
    id: 'markdown',
    name: 'Markdown',
    extensions: ['.md', '.mdx'],
    aliases: ['md'],
    loader: () => import('@codemirror/lang-markdown'),
  },
  {
    id: 'rust',
    name: 'Rust',
    extensions: ['.rs'],
    aliases: ['rs'],
    loader: () => import('@codemirror/lang-rust'),
  },
  {
    id: 'sql',
    name: 'SQL',
    extensions: ['.sql'],
    aliases: [],
    loader: () => import('@codemirror/lang-sql'),
  },
  {
    id: 'xml',
    name: 'XML',
    extensions: ['.xml', '.svg'],
    aliases: [],
    loader: () => import('@codemirror/lang-xml'),
  },
  {
    id: 'php',
    name: 'PHP',
    extensions: ['.php'],
    aliases: [],
    loader: () => import('@codemirror/lang-php'),
  },
]

export function getLanguageById(id: string): LanguageDefinition | undefined {
  return languages.find((l) => l.id === id)
}

export function getLanguageByExtension(ext: string): LanguageDefinition | undefined {
  return languages.find((l) => l.extensions.includes(ext.toLowerCase()))
}
