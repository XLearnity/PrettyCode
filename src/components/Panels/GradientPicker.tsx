import { useBackgroundStore } from '../../store/useBackgroundStore'
import { ColorPicker } from './ColorPicker'

const PRESET_GRADIENTS = [
  [{ color: '#667eea', position: 0 }, { color: '#764ba2', position: 100 }],
  [{ color: '#f093fb', position: 0 }, { color: '#f5576c', position: 100 }],
  [{ color: '#4facfe', position: 0 }, { color: '#00f2fe', position: 100 }],
  [{ color: '#43e97b', position: 0 }, { color: '#38f9d7', position: 100 }],
  [{ color: '#fa709a', position: 0 }, { color: '#fee140', position: 100 }],
  [{ color: '#a18cd1', position: 0 }, { color: '#fbc2eb', position: 100 }],
  [{ color: '#fccb90', position: 0 }, { color: '#d57eeb', position: 100 }],
  [{ color: '#e0c3fc', position: 0 }, { color: '#8ec5fc', position: 100 }],
]

export function GradientPicker() {
  const { gradient, setGradientAngle, setGradientStops } = useBackgroundStore()

  return (
    <div className="space-y-4">
      <div>
        <label className="text-xs text-dark-300 block mb-2">Preset Gradients</label>
        <div className="grid grid-cols-4 gap-2">
          {PRESET_GRADIENTS.map((stops, i) => (
            <button
              key={i}
              onClick={() => setGradientStops(stops)}
              className="w-full h-8 rounded-md border border-dark-500 hover:border-dark-300 transition-colors"
              style={{
                background: `linear-gradient(135deg, ${stops[0].color}, ${stops[1].color})`,
              }}
            />
          ))}
        </div>
      </div>

      <div>
        <label className="text-xs text-dark-300 block mb-1">
          Angle: {gradient.angle}°
        </label>
        <input
          type="range"
          min={0}
          max={360}
          value={gradient.angle}
          onChange={(e) => setGradientAngle(Number(e.target.value))}
          className="w-full accent-blue-500"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <ColorPicker
          label="Start Color"
          color={gradient.stops[0]?.color ?? '#667eea'}
          onChange={(color) => {
            const stops = [...gradient.stops]
            stops[0] = { ...stops[0], color }
            setGradientStops(stops)
          }}
        />
        <ColorPicker
          label="End Color"
          color={gradient.stops[1]?.color ?? '#764ba2'}
          onChange={(color) => {
            const stops = [...gradient.stops]
            stops[1] = { ...stops[1], color }
            setGradientStops(stops)
          }}
        />
      </div>
    </div>
  )
}
