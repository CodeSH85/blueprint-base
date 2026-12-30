import { Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useDarkMode } from '@/hooks/useDarkMode'
import { cn } from '@/lib/utils'

interface ITopBarProps {
  className?: string
  items: {
    key: string
    label: string
    icon?: React.ReactNode
    onClick?: () => void
  }[]
}

export const TopBar = (props: ITopBarProps) => {
  const { className, items } = props

  const { darkMode, toggleDarkMode } = useDarkMode()

  return (
    <header
      className={cn(
        'flex items-center justify-between border-b bg-sidebar p-2 text-sidebar-foreground',
        className
      )}
    >
      <div className='flex items-center gap-2'>
        {
          items.map(item => (
            <Button
              key={item.key}
              variant='ghost'
              size='icon'
              aria-label={item.label}
              onClick={item.onClick}
            >
              {item.icon}
            </Button>
          ))
        }
      </div>
      <Button
        variant='ghost'
        size='icon'
        aria-label='Toggle dark mode'
        onClick={toggleDarkMode}
      >
        {darkMode ? <Moon /> : <Sun />}
      </Button>
    </header>
  )
}
