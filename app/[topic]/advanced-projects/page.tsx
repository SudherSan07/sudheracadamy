import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { notFound } from "next/navigation"

const projectData: Record<
  string,
  { title: string; projects: Array<{ id: number; name: string; difficulty: string; description: string }> }
> = {
  embedded: {
    title: "Embedded Systems - Advanced Projects",
    projects: [
      {
        id: 1,
        name: "Home Automation System",
        difficulty: "Advanced",
        description: "Complete multi-room automation with sensors",
      },
      {
        id: 2,
        name: "Digital Oscilloscope",
        difficulty: "Advanced",
        description: "Build a basic oscilloscope with ADC",
      },
      { id: 3, name: "Data Logger", difficulty: "Advanced", description: "Multi-sensor data logging to SD card" },
      {
        id: 4,
        name: "RFID Access Control",
        difficulty: "Advanced",
        description: "Security system with RFID authentication",
      },
    ],
  },
  iot: {
    title: "IoT - Advanced Projects",
    projects: [
      {
        id: 1,
        name: "Smart Home Hub",
        difficulty: "Advanced",
        description: "Central control for multiple IoT devices",
      },
      {
        id: 2,
        name: "Industrial Monitoring System",
        difficulty: "Advanced",
        description: "Monitor industrial parameters remotely",
      },
      {
        id: 3,
        name: "Voice-Controlled Automation",
        difficulty: "Advanced",
        description: "Integrate voice assistant with IoT",
      },
    ],
  },
  robotics: {
    title: "Robotics - Advanced Projects",
    projects: [
      {
        id: 1,
        name: "Autonomous Navigation Robot",
        difficulty: "Advanced",
        description: "Self-navigating robot with mapping",
      },
      {
        id: 2,
        name: "Robotic Arm with Vision",
        difficulty: "Advanced",
        description: "Pick and place with computer vision",
      },
      {
        id: 3,
        name: "Quadruped Walking Robot",
        difficulty: "Advanced",
        description: "Four-legged robot with gait control",
      },
    ],
  },
  pcb: {
    title: "PCB Design - Advanced Projects",
    projects: [
      { id: 1, name: "Multi-layer IoT Board", difficulty: "Advanced", description: "4-layer PCB with WiFi module" },
      { id: 2, name: "Motor Controller PCB", difficulty: "Advanced", description: "High-current motor driver board" },
      {
        id: 3,
        name: "Audio Amplifier PCB",
        difficulty: "Advanced",
        description: "High-fidelity audio amplifier design",
      },
    ],
  },
  "3d-modeling": {
    title: "3D Modeling - Advanced Projects",
    projects: [
      { id: 1, name: "Robot Chassis", difficulty: "Advanced", description: "Complete robot frame with assembly" },
      { id: 2, name: "Drone Frame", difficulty: "Advanced", description: "Lightweight quadcopter frame" },
      {
        id: 3,
        name: "Multi-part Enclosure",
        difficulty: "Advanced",
        description: "Complex enclosure with snap-fit parts",
      },
    ],
  },
}

export default async function AdvancedProjectsPage({ params }: { params: Promise<{ topic: string }> }) {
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
          <p className="text-muted-foreground mt-2">Challenge yourself with complex projects</p>
        </div>
      </header>

      <main className="container py-12">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {data.projects.map((project) => (
            <Link
              key={project.id}
              href={`/${topic}/advanced-projects/${project.id}`}
              className="group rounded-lg border border-border bg-card p-6 transition-all hover:shadow-lg hover:-translate-y-1"
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                  Project {project.id}
                </h3>
                <span className="px-2 py-1 rounded text-xs font-medium bg-orange-500/10 text-orange-500">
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
