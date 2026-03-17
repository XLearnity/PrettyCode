import { useRef, useEffect, useCallback } from 'react'
import { EditorView, lineNumbers } from '@codemirror/view'
import { EditorState, Compartment } from '@codemirror/state'
import { useEditorStore } from '../../store/useEditorStore'
import { useThemeStore } from '../../store/useThemeStore'
import { useSettingsStore } from '../../store/useSettingsStore'
import { getThemeById, createEditorTheme } from '../../themes'
import { getLanguageById } from '../../languages'

const languageCompartment = new Compartment()
const themeCompartment = new Compartment()
const lineNumbersCompartment = new Compartment()

export function CodeEditor() {
  const containerRef = useRef<HTMLDivElement>(null)
  const viewRef = useRef<EditorView | null>(null)
  const { code, language, setCode } = useEditorStore()
  const { activeThemeId, customThemes } = useThemeStore()
  const { settings } = useSettingsStore()

  const theme = getThemeById(activeThemeId, customThemes)

  const createView = useCallback(async () => {
    if (!containerRef.current) return

    const langExt = await loadLanguage(language)
    const themeExt = theme ? createEditorTheme(theme.colors) : []

    const state = EditorState.create({
      doc: code,
      extensions: [
        languageCompartment.of(langExt),
        themeCompartment.of(themeExt),
        lineNumbersCompartment.of(settings.lineNumbers ? lineNumbers() : []),
        EditorView.updateListener.of((update) => {
          if (update.docChanged) {
            setCode(update.state.doc.toString())
          }
        }),
        EditorView.theme({
          '&': {
            fontSize: `${settings.fontSize}px`,
            fontFamily: `'${settings.fontFamily}', monospace`,
          },
          '.cm-content': {
            lineHeight: String(settings.lineHeight),
          },
          '.cm-scroller': {
            fontFamily: `'${settings.fontFamily}', monospace`,
          },
        }),
      ],
    })

    const view = new EditorView({
      state,
      parent: containerRef.current,
    })

    viewRef.current = view
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    createView()
    return () => {
      viewRef.current?.destroy()
      viewRef.current = null
    }
  }, [createView])

  // Update language
  useEffect(() => {
    if (!viewRef.current) return
    loadLanguage(language).then((langExt) => {
      viewRef.current?.dispatch({
        effects: languageCompartment.reconfigure(langExt),
      })
    })
  }, [language])

  // Update theme
  useEffect(() => {
    if (!viewRef.current || !theme) return
    viewRef.current.dispatch({
      effects: themeCompartment.reconfigure(createEditorTheme(theme.colors)),
    })
  }, [activeThemeId, theme])

  // Update line numbers
  useEffect(() => {
    if (!viewRef.current) return
    viewRef.current.dispatch({
      effects: lineNumbersCompartment.reconfigure(settings.lineNumbers ? lineNumbers() : []),
    })
  }, [settings.lineNumbers])

  // Update code when store changes (e.g. file drop)
  useEffect(() => {
    const view = viewRef.current
    if (!view) return
    const currentDoc = view.state.doc.toString()
    if (currentDoc !== code) {
      view.dispatch({
        changes: { from: 0, to: currentDoc.length, insert: code },
      })
    }
  }, [code])

  return <div ref={containerRef} className="min-h-[100px]" />
}

async function loadLanguage(langId: string) {
  const langDef = getLanguageById(langId)
  if (!langDef) return []
  try {
    const mod = await langDef.loader()
    // Each CM6 language module exports a function like javascript(), python(), etc.
    const fnName = langId === 'cpp' ? 'cpp' : langId === 'typescript' ? 'javascript' : langId
    const langFn = (mod as Record<string, unknown>)[fnName]
    if (typeof langFn === 'function') {
      return langId === 'typescript'
        ? [(langFn as (config?: { typescript: boolean }) => { extension: unknown })({ typescript: true }).extension]
        : [(langFn as () => { extension: unknown })().extension]
    }
    return []
  } catch {
    return []
  }
}
