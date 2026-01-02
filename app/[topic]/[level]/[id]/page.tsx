import Link from "next/link"
import { ArrowLeft, Youtube, ExternalLink } from "lucide-react"
import Image from "next/image"

const detailedProjects: Record<string, any> = {
  "embedded-basic-1": {
    title: "LED Blink Project",
    difficulty: "Beginner",
    duration: "30 minutes",
    description:
      'Learn the fundamentals of digital output by controlling an LED. This is the "Hello World" of embedded systems.',
    components: ["1x Arduino Uno", "1x LED (any color)", "1x 220Ω Resistor", "1x Breadboard", "Jumper Wires"],
    circuit: "Connect LED anode to Arduino pin 13 through 220Ω resistor, cathode to GND",
    code: `// LED Blink Program
void setup() {
  pinMode(13, OUTPUT);  // Set pin 13 as output
}

void loop() {
  digitalWrite(13, HIGH);  // Turn LED on
  delay(1000);            // Wait 1 second
  digitalWrite(13, LOW);   // Turn LED off
  delay(1000);            // Wait 1 second
}`,
    workingProcedure: [
      "Connect the LED to pin 13 of Arduino through resistor",
      "Upload the code to Arduino using Arduino IDE",
      "The LED will start blinking with 1-second intervals",
      "Try changing delay values to modify blink speed",
    ],
    youtubeLinks: [
      "https://www.youtube.com/results?search_query=arduino+led+blink+tutorial",
      "https://www.youtube.com/results?search_query=arduino+basics+for+beginners",
    ],
    learningPoints: [
      "Understand digital output (HIGH/LOW)",
      "Learn pinMode() and digitalWrite() functions",
      "Master delay() function for timing",
      "Calculate LED current limiting resistor",
    ],
  },
  "embedded-basic-3": {
    title: "Temperature Display System",
    difficulty: "Intermediate",
    duration: "2 hours",
    description: "Build a temperature monitoring system with LCD display using DHT11 sensor.",
    components: [
      "1x Arduino Uno",
      "1x DHT11 Temperature Sensor",
      "1x 16x2 LCD Display",
      "1x 10kΩ Potentiometer",
      "Jumper Wires",
      "Breadboard",
    ],
    circuit: "Connect DHT11 data pin to Arduino pin 2, LCD pins (RS, E, D4-D7) to Arduino digital pins",
    code: `#include <DHT.h>
#include <LiquidCrystal.h>

#define DHTPIN 2
#define DHTTYPE DHT11

DHT dht(DHTPIN, DHTTYPE);
LiquidCrystal lcd(7, 8, 9, 10, 11, 12);

void setup() {
  lcd.begin(16, 2);
  dht.begin();
  lcd.print("Temp Monitor");
  delay(2000);
}

void loop() {
  float temp = dht.readTemperature();
  float humidity = dht.readHumidity();
  
  lcd.clear();
  lcd.setCursor(0, 0);
  lcd.print("Temp: ");
  lcd.print(temp);
  lcd.print("C");
  
  lcd.setCursor(0, 1);
  lcd.print("Humidity: ");
  lcd.print(humidity);
  lcd.print("%");
  
  delay(2000);
}`,
    workingProcedure: [
      "Wire the DHT11 sensor to Arduino pin 2",
      "Connect LCD display pins to Arduino",
      "Adjust LCD contrast using potentiometer",
      "Install DHT library in Arduino IDE",
      "Upload code and view temperature readings",
    ],
    youtubeLinks: [
      "https://www.youtube.com/results?search_query=dht11+lcd+arduino+tutorial",
      "https://www.youtube.com/results?search_query=temperature+monitoring+project",
    ],
  },
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ topic: string; level: string; id: string }>
}) {
  const { topic, level, id } = await params
  const projectKey = `${topic}-${level.split("-")[0]}-${id}`
  const project = detailedProjects[projectKey]

  if (!project) {
    return (
      <div className="min-h-screen">
        <header className="border-b border-border">
          <div className="container py-6">
            <Link
              href={`/${topic}/${level}`}
              className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-4"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Projects
            </Link>
            <h1 className="text-4xl font-bold">Project {id}</h1>
          </div>
        </header>

        <main className="container py-12">
          <div className="max-w-4xl mx-auto">
            <div className="rounded-lg border border-border bg-card p-8 mb-8">
              <h2 className="text-2xl font-bold mb-4">Project Overview</h2>
              <p className="text-muted-foreground mb-6">
                This is a {level.includes("basic") ? "basic" : "advanced"} level project in {topic}.
              </p>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div>
                  <h3 className="text-lg font-semibold mb-3">Required Components</h3>
                  <ul className="space-y-2">
                    <li className="text-muted-foreground">• Microcontroller board</li>
                    <li className="text-muted-foreground">• Sensors/actuators</li>
                    <li className="text-muted-foreground">• Connecting wires</li>
                    <li className="text-muted-foreground">• Breadboard</li>
                    <li className="text-muted-foreground">• Power supply</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-3">Skills You'll Learn</h3>
                  <ul className="space-y-2">
                    <li className="text-muted-foreground">• Circuit design</li>
                    <li className="text-muted-foreground">• Programming</li>
                    <li className="text-muted-foreground">• Troubleshooting</li>
                    <li className="text-muted-foreground">• Component interfacing</li>
                  </ul>
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-lg font-semibold mb-3">Circuit Diagram</h3>
                <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-muted">
                  <Image
                    src={`/.jpg?height=400&width=600&query=${encodeURIComponent(topic + " project circuit diagram")}`}
                    alt="Circuit Diagram"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-lg font-semibold mb-3">Working Procedure</h3>
                <ol className="space-y-3">
                  <li className="text-muted-foreground">1. Gather all required components</li>
                  <li className="text-muted-foreground">2. Build the circuit as per diagram</li>
                  <li className="text-muted-foreground">3. Write and upload the program</li>
                  <li className="text-muted-foreground">4. Test and troubleshoot</li>
                  <li className="text-muted-foreground">5. Document your results</li>
                </ol>
              </div>

              <div className="mb-8">
                <h3 className="text-lg font-semibold mb-3">Program Code</h3>
                <pre className="bg-muted p-4 rounded-lg overflow-x-auto">
                  <code className="text-sm">{`// Your project code will go here
void setup() {
  // Initialization
}

void loop() {
  // Main logic
}`}</code>
                </pre>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3">Video Tutorials</h3>
                <div className="space-y-3">
                  <a
                    href={`https://www.youtube.com/results?search_query=${encodeURIComponent(topic + " " + level + " project tutorial")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-4 rounded-lg border border-border hover:bg-accent transition-colors"
                  >
                    <Youtube className="h-6 w-6 text-red-500" />
                    <span>Watch tutorial videos on YouTube</span>
                    <ExternalLink className="h-4 w-4 ml-auto" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <header className="border-b border-border">
        <div className="container py-6">
          <Link
            href={`/${topic}/${level}`}
            className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Projects
          </Link>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-4xl font-bold">{project.title}</h1>
            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
              {project.difficulty}
            </span>
          </div>
          <p className="text-muted-foreground">Duration: {project.duration}</p>
        </div>
      </header>

      <main className="container py-12">
        <div className="max-w-4xl mx-auto">
          <div className="rounded-lg border border-border bg-card p-8 mb-8">
            <h2 className="text-2xl font-bold mb-4">Project Description</h2>
            <p className="text-muted-foreground">{project.description}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="rounded-lg border border-border bg-card p-6">
              <h3 className="text-lg font-semibold mb-4">Required Components</h3>
              <ul className="space-y-2">
                {project.components.map((component: string, idx: number) => (
                  <li key={idx} className="text-muted-foreground flex items-start">
                    <span className="text-primary mr-2">•</span>
                    {component}
                  </li>
                ))}
              </ul>
            </div>

            {project.learningPoints && (
              <div className="rounded-lg border border-border bg-card p-6">
                <h3 className="text-lg font-semibold mb-4">What You'll Learn</h3>
                <ul className="space-y-2">
                  {project.learningPoints.map((point: string, idx: number) => (
                    <li key={idx} className="text-muted-foreground flex items-start">
                      <span className="text-primary mr-2">✓</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="rounded-lg border border-border bg-card p-8 mb-8">
            <h3 className="text-lg font-semibold mb-4">Circuit Connections</h3>
            <p className="text-muted-foreground mb-6">{project.circuit}</p>
            <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-muted">
              <Image
                src={`/.jpg?height=400&width=600&query=${encodeURIComponent(project.title + " circuit diagram")}`}
                alt="Circuit Diagram"
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div className="rounded-lg border border-border bg-card p-8 mb-8">
            <h3 className="text-lg font-semibold mb-4">Working Procedure</h3>
            <ol className="space-y-3">
              {project.workingProcedure.map((step: string, idx: number) => (
                <li key={idx} className="text-muted-foreground flex items-start">
                  <span className="font-semibold text-primary mr-3">{idx + 1}.</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-lg border border-border bg-card p-8 mb-8">
            <h3 className="text-lg font-semibold mb-4">Program Code</h3>
            <pre className="bg-muted p-6 rounded-lg overflow-x-auto">
              <code className="text-sm font-mono">{project.code}</code>
            </pre>
          </div>

          <div className="rounded-lg border border-border bg-card p-8">
            <h3 className="text-lg font-semibold mb-4">Video Tutorials</h3>
            <div className="space-y-3">
              {project.youtubeLinks.map((link: string, idx: number) => (
                <a
                  key={idx}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 rounded-lg border border-border hover:bg-accent transition-colors group"
                >
                  <Youtube className="h-6 w-6 text-red-500 flex-shrink-0" />
                  <span className="group-hover:text-primary transition-colors">
                    Tutorial Video {idx + 1} - Watch on YouTube
                  </span>
                  <ExternalLink className="h-4 w-4 ml-auto flex-shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
