import { useId } from 'react'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'

interface YesNoToggleProps {
  label: string
  value: boolean
  onChange: (value: boolean) => void
}

export function YesNoToggle({ label, value, onChange }: YesNoToggleProps) {
  const id = useId()
  return (
    <div className="flex justify-between items-center gap-3">
      <Label htmlFor={id}>{label}</Label>
      <Switch id={id} checked={value} onCheckedChange={onChange} />
    </div>
  )
}
