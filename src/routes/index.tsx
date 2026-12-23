import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <div className="starter-home p-8">
      Why something stand still while some fall?
    </div>
  )
}
