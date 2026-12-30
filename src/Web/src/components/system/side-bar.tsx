import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface ISideBarProps {
  className?: string
  expand?: boolean
  modules: {
    name: string
    key: string
    icon?: React.ReactNode
  }[]
}

export const SideBar = (props: ISideBarProps) => {
  const { className, modules, expand } = props

  return (
    <nav
      className={cn(
        'flex h-full flex-col gap-1 border-r bg-sidebar p-2 text-sidebar-foreground',
        expand && 'w-48',
        className
      )}
    >
      {
        modules.map(module => (
          <Button
            key={module.key}
            variant='ghost'
            size={expand ? 'default' : 'icon'}
            className={cn(expand && 'w-full justify-start')}
            aria-label={module.name}
          >
            {module.icon}
            {expand && module.name}
          </Button>
        ))
      }
    </nav>
  )
}
