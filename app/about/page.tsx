import Link from "next/link"
import { ArrowLeft, MapPin, Phone, Linkedin, Instagram, Mail } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <header className="border-b border-border">
        <div className="container py-6">
          <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>
          <h1 className="text-4xl font-bold">About Me</h1>
        </div>
      </header>

      <main className="container py-12">
        <div className="max-w-3xl mx-auto">
          <div className="rounded-lg border border-border bg-card p-8 mb-8">
            <h2 className="text-2xl font-bold mb-6">Contact Information</h2>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium">Address</p>
                  <p className="text-muted-foreground">273, Kamarajer Nagar</p>
                  <p className="text-muted-foreground">Melkavarapattu, 607112</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                <div>
                  <p className="font-medium">Phone & WhatsApp</p>
                  <a href="tel:+919344966327" className="text-muted-foreground hover:text-primary transition-colors">
                    +91 9344966327
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                <div>
                  <p className="font-medium">Email</p>
                  <a
                    href="mailto:sudhersan505@gmail.com"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    sudhersan505@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-border bg-card p-8">
            <h2 className="text-2xl font-bold mb-6">Connect With Me</h2>

            <div className="space-y-4">
              <a
                href="https://www.linkedin.com/in/sudhersan-v-457434289?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 rounded-lg border border-border hover:bg-accent transition-colors group"
              >
                <Linkedin className="h-6 w-6 text-blue-600 flex-shrink-0" />
                <div className="flex-1">
                  <p className="font-medium group-hover:text-primary transition-colors">LinkedIn</p>
                  <p className="text-sm text-muted-foreground">Connect professionally</p>
                </div>
              </a>

              <a
                href="https://www.instagram.com/single___king_07?igsh=MTg5MHYxZjk5Y2tjNw=="
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 rounded-lg border border-border hover:bg-accent transition-colors group"
              >
                <Instagram className="h-6 w-6 text-pink-600 flex-shrink-0" />
                <div className="flex-1">
                  <p className="font-medium group-hover:text-primary transition-colors">Instagram</p>
                  <p className="text-sm text-muted-foreground">Follow for updates</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
