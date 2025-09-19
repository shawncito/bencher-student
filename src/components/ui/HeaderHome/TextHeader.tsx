import React from 'react'
import { cn } from '@/lib/utils'

interface TextHeaderProps {
    children?: React.ReactNode;
  }

const TextHeader = ({ children }: TextHeaderProps) => {
  return (
    <div className= {cn('text-3xl font-normal font-righteous tracking-tight mt-4 ml-8 mb-4')}>
        STAMP
        {children}
    </div>
  )
}

export default TextHeader;