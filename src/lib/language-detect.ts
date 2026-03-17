export function detectLanguage(code: string): string {
  const trimmed = code.trim()

  if (/^<\?php/.test(trimmed)) return 'php'
  if (/^<!DOCTYPE\s+html|^<html/i.test(trimmed)) return 'html'
  if (/^\s*\{[\s\n]*"/.test(trimmed)) return 'json'
  if (/^---\n/.test(trimmed) || /^#{1,6}\s/.test(trimmed)) return 'markdown'
  if (/^<\?xml/.test(trimmed)) return 'xml'

  if (/^(import|export)\s/.test(trimmed) || /=>\s*[{(]/.test(trimmed) || /\bconsole\./.test(trimmed))
    return 'javascript'
  if (/^(interface|type)\s+\w+/.test(trimmed) || /:\s*(string|number|boolean)/.test(trimmed))
    return 'typescript'
  if (/^(def |class |import |from |print\(|if __name__)/.test(trimmed)) return 'python'
  if (/^(fn |let\s+mut |use\s+|pub\s+(fn|struct|enum|mod)|impl\s)/.test(trimmed)) return 'rust'
  if (/^(public\s+class|System\.out\.)/.test(trimmed)) return 'java'
  if (/^#include\s|^int\s+main\(|->|std::/.test(trimmed)) return 'cpp'
  if (/^(SELECT|INSERT|UPDATE|DELETE|CREATE|ALTER|DROP)\s/i.test(trimmed)) return 'sql'
  if (/^[.#]?\w+\s*\{[\s\S]*?:/.test(trimmed) && !/function|return|if/.test(trimmed)) return 'css'

  return 'javascript'
}
