import { Button } from '@/components/ui/button'
import { cn } from '@/utils'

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
    <div
      className={cn(
        `
        h-full
        bg-bg-base-1 text-on-bg-base-1
        p-md transition-all duration-150 ease-in max-w-48
        `, className
      )}
    >
      {
        modules.map(module => {
          return (
            expand
              ?
              <Button
                variant='flat'
                color='info'
                size='md'
                key={module.key}
                className='w-full'
                prependIcon={module.icon || undefined}
              >
                {module.name}
              </Button>
              :
              <Button
                variant='flat'
                color='info'
                size='md'
                icon
                key={module.key}
                className='w-full'
              >
                { module.icon }
              </Button>
          )
        })
      }
    </div>
  )
}
