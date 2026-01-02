import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { notFound } from "next/navigation"

const introContent: Record<
  string,
  {
    title: string
    sections: Array<{ title: string; content: string; images: string[] }>
    components: Array<{ name: string; types: string[]; link: string }>
  }
> = {
  embedded: {
    title: "Embedded Systems Introduction",
    sections: [
      {
        title: "What are Embedded Systems?",
        content:
          "Embedded systems are specialized computing systems that perform dedicated functions within larger mechanical or electrical systems. They combine hardware and software to control, monitor, and assist operations.",
        images: [],
      },
      {
        title: "Applications",
        content:
          "Embedded systems are everywhere - from home appliances and automobiles to industrial machines and medical devices. They form the backbone of modern IoT and smart systems.",
        images: [],
      },
    ],
    components: [
      {
        name: "Microcontrollers",
        types: ["Arduino Uno", "ESP32", "STM32", "Raspberry Pi Pico", "ATmega328P"],
        link: "microcontrollers",
      },
      {
        name: "Sensors",
        types: ["Temperature (DHT11, DHT22)", "Ultrasonic (HC-SR04)", "IR Sensor", "Motion (PIR)", "Light (LDR)"],
        link: "sensors",
      },
    ],
  },
  iot: {
    title: "Internet of Things Introduction",
    sections: [
      {
        title: "What is IoT?",
        content:
          "IoT (Internet of Things) refers to a network of physical devices embedded with sensors, software, and connectivity to exchange data over the internet. It enables devices to communicate and be controlled remotely.",
        images: [],
      },
    ],
    components: [
      {
        name: "IoT Platforms",
        types: ["ESP8266", "ESP32", "NodeMCU", "Arduino IoT Cloud", "Raspberry Pi"],
        link: "platforms",
      },
      {
        name: "Communication Protocols",
        types: ["WiFi", "Bluetooth", "MQTT", "HTTP/HTTPS", "LoRa"],
        link: "protocols",
      },
    ],
  },
  robotics: {
    title: "Robotics Basics Introduction",
    sections: [
      {
        title: "What is Robotics?",
        content:
          "Robotics combines mechanical engineering, electrical engineering, and computer science to design, build, and program robots that can perform tasks autonomously or with minimal human intervention.",
        images: [],
      },
    ],
    components: [
      {
        name: "Motors & Actuators",
        types: ["DC Motors", "Servo Motors", "Stepper Motors", "Motor Drivers (L298N)", "Gearboxes"],
        link: "motors",
      },
      {
        name: "Robot Sensors",
        types: ["Line Follower", "Obstacle Detection", "Encoders", "IMU", "Camera Modules"],
        link: "robot-sensors",
      },
    ],
  },
  pcb: {
    title: "PCB Design Introduction",
    sections: [
      {
        title: "What is PCB Design?",
        content:
          "PCB (Printed Circuit Board) design is the process of creating the layout for electronic circuits. It involves schematic capture, component placement, routing traces, and preparing files for manufacturing.",
        images: [],
      },
    ],
    components: [
      {
        name: "Design Software",
        types: ["KiCad", "Eagle", "Altium Designer", "EasyEDA", "Proteus"],
        link: "software",
      },
      {
        name: "PCB Components",
        types: ["Resistors", "Capacitors", "ICs", "Connectors", "Through-hole vs SMD"],
        link: "components",
      },
    ],
  },
  "3d-modeling": {
    title: "3D Modeling Introduction",
    sections: [
      {
        title: "What is 3D Modeling?",
        content:
          "3D modeling for electronics involves creating enclosures, mounting brackets, and mechanical parts for your projects. It's essential for professional product development and prototyping.",
        images: [],
      },
    ],
    components: [
      {
        name: "Modeling Software",
        types: ["Fusion 360", "Tinkercad", "FreeCAD", "Blender", "SolidWorks"],
        link: "software",
      },
      {
        name: "Design Elements",
        types: ["Enclosures", "Mounting Brackets", "Custom PCB Holders", "Gears & Mechanical Parts"],
        link: "elements",
      },
    ],
  },
}

export default async function IntroductionPage({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params
  const content = introContent[topic]

  if (!content) {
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
          <h1 className="text-4xl font-bold">{content.title}</h1>
        </div>
      </header>

      <main className="container py-12">
        <div className="max-w-4xl mx-auto space-y-12">
          {content.sections.map((section, idx) => (
            <section key={idx} className="prose prose-slate dark:prose-invert max-w-none">
              <h2 className="text-2xl font-bold mb-4">{section.title}</h2>
              <p className="text-muted-foreground leading-relaxed">{section.content}</p>
            </section>
          ))}

          <section>
            <h2 className="text-2xl font-bold mb-6">Key Components</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {content.components.map((component, idx) => (
                <Link
                  key={idx}
                  href={`/${topic}/introduction/${component.link}`}
                  className="group rounded-lg border border-border bg-card p-6 transition-all hover:shadow-lg hover:-translate-y-1"
                >
                  <h3 className="text-xl font-semibold mb-4 group-hover:text-primary transition-colors">
                    {component.name}
                  </h3>
                  <ul className="space-y-2">
                    {component.types.map((type, typeIdx) => (
                      <li key={typeIdx} className="text-sm text-muted-foreground">
                        • {type}
                      </li>
                    ))}
                  </ul>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
