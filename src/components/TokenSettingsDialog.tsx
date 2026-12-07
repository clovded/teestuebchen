import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

interface TokenSettingsDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  hasToken: boolean
  onSave: (token: string) => void
  onClear: () => void
}

export function TokenSettingsDialog({ open, onOpenChange, hasToken, onSave, onClear }: TokenSettingsDialogProps) {
  const [value, setValue] = useState('')

  function handleSave() {
    if (!value.trim()) return
    onSave(value.trim())
    setValue('')
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Zugriffstoken</DialogTitle>
          <DialogDescription>
            {hasToken
              ? 'Ein Token ist hinterlegt. Bewertungen werden gespeichert.'
              : 'Ohne Token kannst du die Seite nur ansehen, aber nicht bewerten.'}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-1.5">
          <Label htmlFor="github-token">GitHub-Token</Label>
          <Input
            id="github-token"
            type="password"
            autoComplete="off"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="github_pat_..."
          />
        </div>

        <DialogFooter>
          {hasToken && (
            <Button variant="ghost" onClick={onClear}>
              Token entfernen
            </Button>
          )}
          <Button onClick={handleSave} disabled={!value.trim()}>
            Speichern
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
