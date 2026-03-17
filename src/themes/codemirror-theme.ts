import { EditorView } from '@codemirror/view'
import { HighlightStyle, syntaxHighlighting } from '@codemirror/language'
import { tags as t } from '@lezer/highlight'
import type { Extension } from '@codemirror/state'
import type { ThemeColors } from './types'

export function createEditorTheme(colors: ThemeColors): Extension {
  const editorTheme = EditorView.theme({
    '&': {
      backgroundColor: colors.background,
      color: colors.text,
    },
    '.cm-content': {
      caretColor: colors.text,
    },
    '.cm-cursor, .cm-dropCursor': {
      borderLeftColor: colors.text,
    },
    '&.cm-focused .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection': {
      backgroundColor: colors.text + '20',
    },
    '.cm-gutters': {
      backgroundColor: colors.background,
      color: colors.comment,
    },
    '.cm-activeLineGutter': {
      color: colors.text,
    },
  }, { dark: isColorDark(colors.background) })

  const highlightStyle = HighlightStyle.define([
    { tag: t.keyword, color: colors.keyword },
    { tag: t.controlKeyword, color: colors.keyword },
    { tag: t.operatorKeyword, color: colors.keyword },
    { tag: t.definitionKeyword, color: colors.keyword },
    { tag: t.moduleKeyword, color: colors.keyword },
    { tag: t.operator, color: colors.operator },
    { tag: t.variableName, color: colors.variable },
    { tag: t.definition(t.variableName), color: colors.definition },
    { tag: t.function(t.variableName), color: colors.definition },
    { tag: t.definition(t.propertyName), color: colors.definition },
    { tag: t.function(t.propertyName), color: colors.definition },
    { tag: t.propertyName, color: colors.property },
    { tag: t.attributeName, color: colors.attribute },
    { tag: t.number, color: colors.number },
    { tag: t.integer, color: colors.number },
    { tag: t.float, color: colors.number },
    { tag: t.string, color: colors.string },
    { tag: t.special(t.string), color: colors.string },
    { tag: t.character, color: colors.string },
    { tag: t.comment, color: colors.comment },
    { tag: t.lineComment, color: colors.comment },
    { tag: t.blockComment, color: colors.comment },
    { tag: t.meta, color: colors.meta },
    { tag: t.processingInstruction, color: colors.meta },
    { tag: t.tagName, color: colors.keyword },
    { tag: t.angleBracket, color: colors.text },
    { tag: t.typeName, color: colors.attribute },
    { tag: t.className, color: colors.attribute },
    { tag: t.namespace, color: colors.attribute },
    { tag: t.macroName, color: colors.definition },
    { tag: t.labelName, color: colors.variable },
    { tag: t.bool, color: colors.number },
    { tag: t.null, color: colors.number },
    { tag: t.atom, color: colors.number },
    { tag: t.self, color: colors.keyword },
    { tag: t.separator, color: colors.operator },
    { tag: t.punctuation, color: colors.text },
    { tag: t.paren, color: colors.text },
    { tag: t.brace, color: colors.text },
    { tag: t.bracket, color: colors.text },
    { tag: t.derefOperator, color: colors.operator },
    { tag: t.regexp, color: colors.string },
    { tag: t.escape, color: colors.meta },
    { tag: t.link, color: colors.property },
    { tag: t.heading, color: colors.definition, fontWeight: 'bold' },
    { tag: t.emphasis, fontStyle: 'italic' },
    { tag: t.strong, fontWeight: 'bold' },
  ])

  return [editorTheme, syntaxHighlighting(highlightStyle)]
}

function isColorDark(hex: string): boolean {
  const c = hex.replace('#', '')
  const r = parseInt(c.substring(0, 2), 16)
  const g = parseInt(c.substring(2, 4), 16)
  const b = parseInt(c.substring(4, 6), 16)
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return luminance < 0.5
}
