import { useState } from 'react'
import { House } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'

const selectItems = [
  { label: 'test 1', value: 'test1' },
  { label: 'test 2', value: 'test2', disabled: true },
  { label: 'test 3', value: 'test3' },
  { label: 'test 4', value: 'test4' }
]

export const TestComponent = () => {
  const [isDisabled, setIsDisabled] = useState(false)
  const [isReadonly, setIsReadonly] = useState(false)
  const [value, setValue] = useState<string | null>('test1')

  return (
    <div className='flex flex-col items-start gap-4'>
      <div className='flex items-center gap-2'>
        <Button size='xs'>Extra small</Button>
        <Button size='sm'>Small</Button>
        <Button>Default</Button>
        <Button size='lg'>Large</Button>
        <Button variant='secondary'>Secondary</Button>
        <Button variant='outline'>Outline</Button>
        <Button variant='destructive'>Destructive</Button>
        <Button disabled>Disabled</Button>
        <Button variant='ghost' size='icon' aria-label='Home'>
          <House />
        </Button>
      </div>

      <div className='flex items-center gap-4'>
        <Label>
          <Checkbox checked={isDisabled} onCheckedChange={setIsDisabled} />
          Disable
        </Label>
        <Label>
          <Checkbox checked={isReadonly} onCheckedChange={setIsReadonly} />
          Readonly
        </Label>
      </div>

      <div className='flex flex-col gap-2'>
        <Label htmlFor='test-select'>Select Label</Label>
        <Select
          items={selectItems}
          value={value}
          onValueChange={setValue}
          disabled={isDisabled}
          readOnly={isReadonly}
        >
          <SelectTrigger id='test-select' className='w-48'>
            <SelectValue placeholder='Select a value' />
          </SelectTrigger>
          <SelectContent>
            {
              selectItems.map(item => (
                <SelectItem key={item.value} value={item.value} disabled={item.disabled}>
                  {item.label}
                </SelectItem>
              ))
            }
          </SelectContent>
        </Select>
        <p className='text-sm text-muted-foreground'>Selected: {value ?? 'none'}</p>
      </div>

      <Input
        className='max-w-sm'
        aria-label='Test input'
        placeholder='Type something'
        disabled={isDisabled}
        readOnly={isReadonly}
      />

      <Dialog>
        <DialogTrigger render={<Button variant='outline' />}>Open dialog</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Dialog Title</DialogTitle>
            <DialogDescription>This is Dialog</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button variant='outline' />}>Cancel</DialogClose>
            <DialogClose render={<Button />}>OK</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
