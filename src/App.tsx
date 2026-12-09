import { KeyRound } from 'lucide-react'
import { useState } from 'react'
import Snowfall from 'react-snowfall'
import { Button } from '@/components/ui/button'
import { CalendarGrid } from './components/CalendarGrid'
import { DayDetail } from './components/DayDetail'
import { TokenSettingsDialog } from './components/TokenSettingsDialog'
import { useGithubToken } from './hooks/useGithubToken'
import { useReviewsData } from './hooks/useReviewsData'

function App() {
  const { token, setToken, clearToken } = useGithubToken()
  const { data, saveReview, saveStatus, canSave } = useReviewsData(token)
  const [openDay, setOpenDay] = useState<number | null>(null)
  const [tokenDialogOpen, setTokenDialogOpen] = useState(false)

  const openDayEntry = data.days.find((d) => d.day === openDay) ?? null

  return (
    <main
      className="relative flex h-svh flex-col items-center justify-center overflow-hidden bg-repeat px-3 py-3 text-stone-800"
      // texture.png: https://transparenttextures.com/ (green-dust-and-scratches pattern)
      style={{
        backgroundColor: '#6c8cb6',
        backgroundImage: `url(${import.meta.env.BASE_URL}images/texture.png)`,
      }}
    >
      <Snowfall style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} />

      <Button
        variant="ghost"
        size="icon-sm"
        className="absolute top-3 right-3"
        onClick={() => setTokenDialogOpen(true)}
        aria-label="Zugriffstoken verwalten"
      >
        <KeyRound className={canSave ? 'text-emerald-600' : 'text-muted-foreground'} />
      </Button>

      <div className="w-full max-w-xl">
        <h1 className="mb-4 text-center text-lg font-heading-logo font-bold text-white">teestübchen</h1>

        <CalendarGrid days={data.days} saveStatus={saveStatus} onOpenDay={setOpenDay} />
      </div>

      {openDayEntry && (
        <DayDetail
          day={openDayEntry.day}
          teaName={openDayEntry.teaName}
          ingredients={openDayEntry.ingredients}
          initialReview={openDayEntry.review}
          canSave={canSave}
          onRequestToken={() => {
            setOpenDay(null)
            setTokenDialogOpen(true)
          }}
          onSave={(review) => {
            saveReview(openDayEntry.day, review)
            setOpenDay(null)
          }}
          onClose={() => setOpenDay(null)}
        />
      )}

      <TokenSettingsDialog
        open={tokenDialogOpen}
        onOpenChange={setTokenDialogOpen}
        hasToken={canSave}
        onSave={setToken}
        onClear={clearToken}
      />
    </main>
  )
}

export default App
