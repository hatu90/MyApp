import React from "react"


interface GroupBoxProps {
  title: string
  children: React.ReactNode
  className?: string
  contentClassName?: string
}

export function GroupBox({ title, children, className, contentClassName }: GroupBoxProps) {
  return (
    <div className={`relative border border-border rounded-lg pt-5 pb-4 px-4 mt-6 bg-background ${className ?? ""}`.trim()}>
      <span className="absolute -top-3 left-4 bg-background px-2 text-base text-foreground font-medium select-none pointer-events-none">
        {title}
      </span>
      <div className={contentClassName ?? "flex flex-col gap-4"}>
        {children}
      </div>
    </div>
  )
}
