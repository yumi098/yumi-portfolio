interface Props {
  name: string
  level: number // 1-5
}

export default function SkillBar({ name, level }: Props) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-sm text-gray-300 w-32 truncate">{name}</span>
      <div className="flex-1 h-1.5 bg-dark-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-primary-500 to-primary-400 rounded-full transition-all"
          style={{ width: `${(level / 5) * 100}%` }}
        />
      </div>
      <span className="text-xs text-gray-500 w-8">{level}/5</span>
    </div>
  )
}
