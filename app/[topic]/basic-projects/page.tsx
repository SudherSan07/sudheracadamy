import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { notFound } from "next/navigation"

const projectData: Record<
  string,
  { title: string; projects: Array<{ id: number; name: string; difficulty: string; description: string }> }
> = {
  embedded: {
    title: "Embedded Systems - Basic Projects",
    projects: [
      {
        id: 1,
        name: "LED Blink",
        difficulty: "Beginner",
        description: "Learn to control an LED with basic digital output",
      },
      { id: 2, name: "Push Button Control", difficulty: "Beginner", description: "Read digital input from a button" },
      {
        id: 3,
        name: "Temperature Display",
        difficulty: "Intermediate",
        description: "Display temperature readings on LCD",
      },
      {
        id: 4,
        name: "Ultrasonic Distance Meter",
        difficulty: "Intermediate",
        description: "Measure distances using ultrasonic sensor",
      },
      {
        id: 5,
        name: "Light-Controlled LED",
        difficulty: "Beginner",
        description: "Automatic LED control using LDR sensor",
      },
    ],
  },
  iot: {
    title: "IoT - Basic Projects",
    projects: [
      {
        id: 1,
        name: "WiFi Web Server",
        difficulty: "Intermediate",
        description: "Create a web server to control devices",
      },
      {
        id: 2,
        name: "Weather Station",
        difficulty: "Intermediate",
        description: "Monitor and log weather data to cloud",
      },
      { id: 3, name: "Smart LED Control", difficulty: "Beginner", description: "Control LEDs remotely via smartphone" },
      {
        id: 4,
        name: "Temperature Logger",
        difficulty: "Intermediate",
        description: "Log temperature data to ThingSpeak",
      },
    ],
  },
  robotics: {
    title: "Robotics - Basic Projects",
    projects: [
      {
        id: 1,
        name: "Obstacle Avoiding Robot",
        difficulty: "Intermediate",
        description: "Robot that avoids obstacles automatically",
      },
      {
        id: 2,
        name: "Line Following Robot",
        difficulty: "Intermediate",
        description: "Robot that follows a black line",
      },
      {
        id: 3,
        name: "Bluetooth Controlled Car",
        difficulty: "Beginner",
        description: "Control robot car via Bluetooth",
      },
      { id: 4, name: "Servo Motor Control", difficulty: "Beginner", description: "Learn to control servo motors" },
    ],
  },
  pcb: {
    title: "PCB Design - Basic Projects",
    projects: [
      { id: 1, name: "LED Flasher PCB", difficulty: "Beginner", description: "Design simple LED flasher circuit" },
      { id: 2, name: "Arduino Shield", difficulty: "Intermediate", description: "Create custom Arduino shield PCB" },
      {
        id: 3,
        name: "Power Supply Board",
        difficulty: "Intermediate",
        description: "Design regulated power supply PCB",
      },
    ],
  },
  "3d-modeling": {
    title: "3D Modeling - Basic Projects",
    projects: [
      { id: 1, name: "Arduino Case", difficulty: "Beginner", description: "Design protective case for Arduino" },
      { id: 2, name: "Sensor Mount", difficulty: "Beginner", description: "Create custom sensor mounting bracket" },
      { id: 3, name: "PCB Enclosure", difficulty: "Intermediate", description: "Design enclosure for custom PCB" },
    ],
  },
}

export default async function BasicProjectsPage({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params
  const data = projectData[topic]

  if (!data) {
    notFound()
  }

  return (
    <div className="min-h-screen">
      <header className="border-b border-border">
        <div className="container py-6">
          <Link
            href={`/${topic}`}
            className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to {topic}
          </Link>
          <h1 className="text-4xl font-bold">{data.title}</h1>
          <p className="text-muted-foreground mt-2">Start with these foundational projects</p>
        </div>
      </header>

      <main className="container py-12">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {data.projects.map((project) => (
            <Link
              key={project.id}
              href={`/${topic}/basic-projects/${project.id}`}
              className="group rounded-lg border border-border bg-card p-6 transition-all hover:shadow-lg hover:-translate-y-1"
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                  Project {project.id}
                </h3>
                <span className="px-2 py-1 rounded text-xs font-medium bg-emerald-500/10 text-emerald-500">
                  {project.difficulty}
                </span>
              </div>
              <h4 className="font-medium mb-2">{project.name}</h4>
              <p className="text-sm text-muted-foreground">{project.description}</p>
            </Link>
          ))}
        </div>
      </main>
    </div>
  )
}
