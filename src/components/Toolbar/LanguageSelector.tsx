import { useEditorStore } from '../../store/useEditorStore'
import { languages } from '../../languages'
import { Dropdown } from '../ui/Dropdown'

export function LanguageSelector() {
  const { language, setLanguage } = useEditorStore()

  const options = [
    { value: 'auto', label: 'Auto Detect' },
    ...languages.map((l) => ({ value: l.id, label: l.name })),
  ]

  return <Dropdown options={options} value={language} onChange={setLanguage} />
}
