import { Button } from "@/components/ui/button"

function Dashboard() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-slate-100">
      <h1 className="text-3xl font-bold">Dashboard</h1>

      <Button>Primary Button</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="destructive">Delete</Button>
    </div>
  )
}

export default Dashboard