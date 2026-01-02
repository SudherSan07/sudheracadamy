import Link from "next/link"
import { ArrowLeft, Book, Layers, Rocket } from "lucide-react"
import { notFound } from "next/navigation"

const topicData: Record<string, { title: string; description: string }> = {
  embedded: {
    title: "Embedded Systems",
    description: "Master microcontrollers, sensors, and embedded programming",
  },
  iot: {
    title: "Internet of Things",
    description: "Build connected devices and IoT applications",
  },
  robotics: {
    title: "Robotics Basics",
    description: "Create intelligent robots with sensors and actuators",
  },
  pcb: {
    title: "PCB Design",
    description: "Design professional circuit boards",
  },
  "3d-modeling": {
    title: "3D Modeling",
    description: "Model enclosures and mechanical parts",
  },
}

export default async function TopicPage({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params
  const data = topicData[topic]

  if (!data) {
    notFound()
  }

  return (
    <div className="min-h-screen">
      <header className="border-b border-border">
        <div className="container py-6">
          <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>
          <h1 className="text-4xl font-bold">{data.title}</h1>
          <p className="text-muted-foreground mt-2">{data.description}</p>
        </div>
      </header>

      <main className="container py-12">
        <div className="grid gap-6 md:grid-cols-3">
          <Link
            href={`/${topic}/introduction`}
            className="group relative overflow-hidden rounded-lg border border-border bg-card p-8 transition-all hover:shadow-lg hover:-translate-y-1"
          >
            <Book className="h-12 w-12 mb-4 text-cyan-500" />
            <h2 className="text-2xl font-semibold mb-2">Introduction</h2>
            <p className="text-muted-foreground">Learn the fundamentals, components, and essential concepts</p>
          </Link>

          <Link
            href={`/${topic}/basic-projects`}
            className="group relative overflow-hidden rounded-lg border border-border bg-card p-8 transition-all hover:shadow-lg hover:-translate-y-1"
          >
            <Layers className="h-12 w-12 mb-4 text-emerald-500" />
            <h2 className="text-2xl font-semibold mb-2">Basic Projects</h2>
            <p className="text-muted-foreground">Start with simple projects to build your skills</p>
          </Link>

          <Link
            href={`/${topic}/advanced-projects`}
            className="group relative overflow-hidden rounded-lg border border-border bg-card p-8 transition-all hover:shadow-lg hover:-translate-y-1"
          >
            <Rocket className="h-12 w-12 mb-4 text-orange-500" />
            <h2 className="text-2xl font-semibold mb-2">Advanced Projects</h2>
            <p className="text-muted-foreground">Challenge yourself with complex real-world projects</p>
          </Link>
        </div>
      </main>
    </div>
  )
}
