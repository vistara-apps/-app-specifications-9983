import { ReactNode } from 'react'

interface AppShellProps {
  children: ReactNode
  variant?: 'default' | 'cyberpunk'
}

export default function AppShell({ children, variant = 'cyberpunk' }: AppShellProps) {
  const shellClasses = variant === 'cyberpunk' 
    ? 'min-h-screen bg-bg text-white'
    : 'min-h-screen bg-white text-gray-900'

  return (
    <div className={shellClasses}>
      <div className="relative">
        {/* Cyberpunk background effects */}
        {variant === 'cyberpunk' && (
          <>
            <div className="fixed inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />
            <div className="fixed top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
          </>
        )}
        
        <div className="relative z-10">
          {children}
        </div>
      </div>
    </div>
  )
}