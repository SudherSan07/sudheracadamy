import Link from "next/link"
import { ThemeToggle } from "@/components/theme-toggle"
import { Cpu, Radio, Bot, PenTool, Box } from "lucide-react"

export default function HomePage() {
  const topics = [
    {
      id: "embedded",
      title: "Embedded Systems",
      description: "Learn microcontrollers, sensors, and embedded programming from basics to advanced",
      icon: Cpu,
      color: "from-cyan-500 to-blue-600",
    },
    {
      id: "iot",
      title: "Internet of Things",
      description: "Build connected devices and IoT applications with real-world projects",
      icon: Radio,
      color: "from-emerald-500 to-teal-600",
    },
    {
      id: "robotics",
      title: "Robotics Basics",
      description: "Create robots with motors, sensors, and intelligent control systems",
      icon: Bot,
      color: "from-orange-500 to-red-600",
    },
    {
      id: "pcb",
      title: "PCB Design",
      description: "Design professional circuit boards from schematic to production",
      icon: PenTool,
      color: "from-pink-500 to-rose-600",
    },
    {
      id: "3d-modeling",
      title: "3D Modeling",
      description: "Model enclosures and mechanical parts for your projects",
      icon: Box,
      color: "from-violet-500 to-purple-600",
    },
  ]

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Cpu className="h-6 w-6" />
            <h1 className="text-xl font-bold">TechLearn Hub</h1>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <Link href="/" className="font-medium transition-colors hover:text-primary">
              Home
            </Link>
            <Link href="/about" className="transition-colors hover:text-primary">
              About
            </Link>
            <Link href="/contact" className="transition-colors hover:text-primary">
              Contact
            </Link>
            <Link href="/login" className="transition-colors hover:text-primary">
              Login
            </Link>
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <main className="container py-12">
        <section className="mb-16 text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-4 text-balance">
            Master <span className="text-primary">Electronics</span> &{" "}
            <span className="text-primary">Embedded Systems</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            From basic concepts to advanced projects. Learn embedded systems, IoT, robotics, PCB design, and 3D modeling
            with detailed tutorials and hands-on projects.
          </p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topics.map((topic) => {
            const Icon = topic.icon
            return (
              <Link
                key={topic.id}
                href={`/${topic.id}`}
                className="group relative overflow-hidden rounded-lg border border-border bg-card p-6 transition-all hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${topic.color} opacity-0 group-hover:opacity-10 transition-opacity`}
                />
                <div className="relative">
                  <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${topic.color} mb-4`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{topic.title}</h3>
                  <p className="text-muted-foreground text-sm">{topic.description}</p>
                </div>
              </Link>
            )
          })}
        </section>
      </main>

      <footer className="border-t border-border mt-24">
        <div className="container py-8 text-center text-sm text-muted-foreground">
          <p>© 2025 TechLearn Hub. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
