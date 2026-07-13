import { HTMLAttributes, ReactNode } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  hoverable?: boolean
  padded?: boolean
}

export default function Card({
  children,
  hoverable = false,
  padded = true,
  className = '',
  ...props
}: CardProps) {
  return (
    <div
      className={`rounded-xl2 bg-white shadow-card border border-slate-100 transition-all duration-300 ${
        hoverable ? 'hover:shadow-cardHover hover:-translate-y-1' : ''
      } ${padded ? 'p-6' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
