'use client'

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { cn } from '@/lib/utils'

export type SelectOption = {
  value: string
  label: string
}

type OptionSelectProps = {
  options: SelectOption[]
  value: string
  onValueChange: (value: string) => void
  label: string
  id?: string
  className?: string
  size?: 'sm' | 'default'
  disabled?: boolean
}

export function OptionSelect({
  options,
  value,
  onValueChange,
  label,
  id,
  className,
  size = 'default',
  disabled,
}: OptionSelectProps) {
  return (
    <Select
      items={options}
      value={value}
      disabled={disabled}
      onValueChange={(next) => {
        if (next) onValueChange(next)
      }}
    >
      <SelectTrigger id={id} size={size} aria-label={label} className={cn('w-full', className)}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
