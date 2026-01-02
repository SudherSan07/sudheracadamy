import Link from "next/link"
import { ArrowLeft, ExternalLink } from "lucide-react"
import { notFound } from "next/navigation"
import Image from "next/image"

const componentData: Record<
  string,
  Record<
    string,
    {
      title: string
      description: string
      items: Array<{
        name: string
        description: string
        specifications: string[]
        applications: string[]
        imageQuery: string
      }>
    }
  >
> = {
  embedded: {
    microcontrollers: {
      title: "Microcontrollers",
      description:
        "The brain of embedded systems, microcontrollers are compact integrated circuits designed to govern specific operations.",
      items: [
        {
          name: "Arduino Uno (ATmega328P)",
          description:
            "The most popular microcontroller for beginners, featuring a simple IDE and vast community support.",
          specifications: [
            "Operating Voltage: 5V",
            "14 Digital I/O Pins",
            "6 Analog Input Pins",
            "Clock Speed: 16 MHz",
            "Flash Memory: 32 KB",
          ],
          applications: ["LED Control", "Sensor Interfacing", "Motor Control", "Home Automation", "IoT Projects"],
          imageQuery: "arduino uno microcontroller board",
        },
        {
          name: "ESP32",
          description: "Powerful microcontroller with built-in WiFi and Bluetooth, ideal for IoT applications.",
          specifications: [
            "Operating Voltage: 3.3V",
            "Dual-core Processor",
            "WiFi & Bluetooth",
            "Clock Speed: 240 MHz",
            "GPIO Pins: 36",
          ],
          applications: ["WiFi Projects", "Bluetooth Communication", "Web Servers", "IoT Devices", "Data Logging"],
          imageQuery: "esp32 development board",
        },
        {
          name: "STM32",
          description: "32-bit ARM Cortex microcontroller family offering high performance and low power consumption.",
          specifications: [
            "32-bit ARM Core",
            "Operating Voltage: 1.8-3.6V",
            "High Speed: Up to 400 MHz",
            "Rich Peripheral Set",
            "Low Power Modes",
          ],
          applications: [
            "Industrial Control",
            "Medical Devices",
            "Motor Control",
            "Audio Processing",
            "Advanced Robotics",
          ],
          imageQuery: "stm32 microcontroller development board",
        },
      ],
    },
    sensors: {
      title: "Sensors",
      description: "Sensors are devices that detect and respond to physical inputs from the environment.",
      items: [
        {
          name: "DHT11 Temperature & Humidity Sensor",
          description: "Basic digital sensor for measuring temperature and humidity with calibrated output.",
          specifications: [
            "Temperature: 0-50°C (±2°C)",
            "Humidity: 20-90% RH (±5%)",
            "Operating Voltage: 3-5.5V",
            "Digital Output",
            "Sampling Rate: 1Hz",
          ],
          applications: ["Weather Stations", "Room Monitoring", "Greenhouse Control", "HVAC Systems", "Smart Home"],
          imageQuery: "dht11 temperature humidity sensor",
        },
        {
          name: "HC-SR04 Ultrasonic Sensor",
          description: "Distance measuring sensor using ultrasonic waves for non-contact measurement.",
          specifications: [
            "Range: 2cm - 400cm",
            "Accuracy: ±3mm",
            "Operating Voltage: 5V",
            "Frequency: 40kHz",
            "Trigger Input: 10µS pulse",
          ],
          applications: [
            "Obstacle Detection",
            "Distance Measurement",
            "Parking Sensors",
            "Robotics",
            "Level Detection",
          ],
          imageQuery: "hc-sr04 ultrasonic distance sensor",
        },
        {
          name: "PIR Motion Sensor",
          description: "Passive infrared sensor that detects motion by measuring infrared radiation.",
          specifications: [
            "Detection Range: 3-7m",
            "Detection Angle: 120°",
            "Operating Voltage: 5-12V",
            "Digital Output",
            "Delay Time: Adjustable",
          ],
          applications: [
            "Security Systems",
            "Automatic Lighting",
            "Presence Detection",
            "Energy Saving",
            "Intruder Alarms",
          ],
          imageQuery: "pir motion sensor module",
        },
      ],
    },
  },
  iot: {
    platforms: {
      title: "IoT Platforms & Boards",
      description: "Hardware platforms designed for Internet of Things applications with wireless connectivity.",
      items: [
        {
          name: "ESP8266 (NodeMCU)",
          description: "Low-cost WiFi microchip perfect for IoT applications with full TCP/IP stack.",
          specifications: [
            "WiFi 802.11 b/g/n",
            "Operating Voltage: 3.3V",
            "Clock Speed: 80-160 MHz",
            "GPIO Pins: 17",
            "Built-in Antenna",
          ],
          applications: [
            "WiFi Web Server",
            "MQTT Communication",
            "Smart Switches",
            "Weather Stations",
            "Home Automation",
          ],
          imageQuery: "nodemcu esp8266 wifi module",
        },
      ],
    },
    protocols: {
      title: "Communication Protocols",
      description: "Standards and protocols used for IoT device communication.",
      items: [
        {
          name: "MQTT Protocol",
          description:
            "Lightweight messaging protocol for small sensors and mobile devices, optimized for high-latency networks.",
          specifications: [
            "Publish-Subscribe Model",
            "QoS Levels: 0, 1, 2",
            "Low Bandwidth",
            "TCP/IP Based",
            "Persistent Sessions",
          ],
          applications: ["IoT Messaging", "Telemetry", "Real-time Updates", "Mobile Push", "Chat Applications"],
          imageQuery: "mqtt protocol diagram",
        },
      ],
    },
  },
  robotics: {
    motors: {
      title: "Motors & Actuators",
      description: "Devices that convert electrical energy into mechanical motion.",
      items: [
        {
          name: "DC Motor",
          description: "Simple motor that rotates continuously when powered, speed controlled by voltage.",
          specifications: [
            "Voltage: 3-12V (typical)",
            "Continuous Rotation",
            "Variable Speed",
            "High Torque Available",
            "Requires Motor Driver",
          ],
          applications: ["Robot Wheels", "Fans", "Pumps", "Conveyor Systems", "Actuators"],
          imageQuery: "dc motor for robotics",
        },
        {
          name: "Servo Motor",
          description: "Precise motor that can rotate to specific angles, commonly 0-180 degrees.",
          specifications: [
            "Rotation: 0-180° (standard)",
            "Control: PWM Signal",
            "Operating Voltage: 4.8-6V",
            "High Precision",
            "Built-in Position Feedback",
          ],
          applications: ["Robot Arms", "Camera Gimbal", "Steering Mechanisms", "Gripper Control", "Pan-Tilt Systems"],
          imageQuery: "servo motor sg90",
        },
      ],
    },
    "robot-sensors": {
      title: "Robot Sensors",
      description: "Sensors specifically used in robotics for navigation and environment detection.",
      items: [
        {
          name: "Line Follower Sensor",
          description: "IR-based sensor to detect and follow lines on the ground.",
          specifications: [
            "IR LED & Phototransistor",
            "Detection Distance: 1-3cm",
            "Digital Output",
            "Operating Voltage: 3.3-5V",
            "Adjustable Sensitivity",
          ],
          applications: [
            "Line Following Robots",
            "Maze Solving",
            "Warehouse Automation",
            "Path Tracking",
            "Industrial Guidance",
          ],
          imageQuery: "line follower ir sensor module",
        },
      ],
    },
  },
  pcb: {
    software: {
      title: "PCB Design Software",
      description: "Software tools for designing and laying out printed circuit boards.",
      items: [
        {
          name: "KiCad",
          description: "Free and open-source PCB design software with professional features.",
          specifications: [
            "Cross-platform",
            "Schematic Capture",
            "3D Viewer",
            "Gerber Export",
            "Large Component Library",
          ],
          applications: [
            "PCB Design",
            "Schematic Drawing",
            "Component Layout",
            "Manufacturing Files",
            "Hobbyist & Professional",
          ],
          imageQuery: "kicad pcb design software",
        },
      ],
    },
    components: {
      title: "PCB Components",
      description: "Electronic components used in PCB assembly.",
      items: [
        {
          name: "Resistors",
          description: "Passive components that resist current flow and divide voltages.",
          specifications: [
            "Through-hole & SMD",
            "Values: Ohms to Megaohms",
            "Power Rating: 1/8W to several Watts",
            "Tolerance: ±1% to ±20%",
            "Color Coded",
          ],
          applications: ["Current Limiting", "Voltage Division", "Pull-up/Pull-down", "Signal Conditioning", "Biasing"],
          imageQuery: "electronic resistors components",
        },
      ],
    },
  },
  "3d-modeling": {
    software: {
      title: "3D Modeling Software",
      description: "Software for creating 3D models and enclosures for electronics projects.",
      items: [
        {
          name: "Fusion 360",
          description: "Professional CAD/CAM software by Autodesk, free for hobbyists and students.",
          specifications: ["Parametric Design", "Assembly Modeling", "CAM for CNC", "Cloud-based", "Rendering"],
          applications: ["Enclosure Design", "Mechanical Parts", "3D Printing", "Product Design", "PCB Integration"],
          imageQuery: "fusion 360 cad software",
        },
        {
          name: "Tinkercad",
          description: "Free, beginner-friendly browser-based 3D modeling tool.",
          specifications: [
            "Web-based",
            "Simple Interface",
            "Block-based Modeling",
            "Direct 3D Print Export",
            "Educational",
          ],
          applications: [
            "Simple Enclosures",
            "Learning 3D Design",
            "Quick Prototypes",
            "Educational Projects",
            "3D Printing",
          ],
          imageQuery: "tinkercad 3d modeling",
        },
      ],
    },
    elements: {
      title: "Design Elements",
      description: "Common elements in 3D modeling for electronics.",
      items: [
        {
          name: "Electronic Enclosures",
          description: "Protective cases designed to house electronic circuits and components.",
          specifications: [
            "Custom Fit",
            "Material: PLA, ABS, PETG",
            "Ventilation",
            "Cable Management",
            "Mounting Features",
          ],
          applications: [
            "Arduino Cases",
            "Raspberry Pi Boxes",
            "Sensor Housings",
            "PCB Protection",
            "Product Packaging",
          ],
          imageQuery: "custom electronic enclosure",
        },
      ],
    },
  },
}

export default async function ComponentPage({
  params,
}: {
  params: Promise<{ topic: string; component: string }>
}) {
  const { topic, component } = await params
  const data = componentData[topic]?.[component]

  if (!data) {
    notFound()
  }

  return (
    <div className="min-h-screen">
      <header className="border-b border-border">
        <div className="container py-6">
          <Link
            href={`/${topic}/introduction`}
            className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Introduction
          </Link>
          <h1 className="text-4xl font-bold">{data.title}</h1>
          <p className="text-muted-foreground mt-2">{data.description}</p>
        </div>
      </header>

      <main className="container py-12">
        <div className="space-y-12">
          {data.items.map((item, idx) => (
            <article key={idx} className="rounded-lg border border-border bg-card p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h2 className="text-2xl font-bold mb-4">{item.name}</h2>
                  <p className="text-muted-foreground mb-6">{item.description}</p>

                  <div className="mb-6">
                    <h3 className="text-lg font-semibold mb-3">Specifications</h3>
                    <ul className="space-y-2">
                      {item.specifications.map((spec, specIdx) => (
                        <li key={specIdx} className="text-sm text-muted-foreground flex items-start">
                          <span className="text-primary mr-2">•</span>
                          {spec}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3">Applications</h3>
                    <div className="flex flex-wrap gap-2">
                      {item.applications.map((app, appIdx) => (
                        <span key={appIdx} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm">
                          {app}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-center">
                  <div className="relative w-full aspect-square rounded-lg overflow-hidden bg-muted">
                    <Image
                      src={`/.jpg?height=400&width=400&query=${encodeURIComponent(item.imageQuery)}`}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-border">
                <a
                  href={`https://www.google.com/search?q=${encodeURIComponent(item.name + " datasheet")}&tbm=isch`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-primary hover:underline"
                >
                  View more images and datasheets
                  <ExternalLink className="h-4 w-4 ml-2" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  )
}
