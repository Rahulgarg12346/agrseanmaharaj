import Link from "next/link"
import { Crown, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-muted border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Crown className="h-6 w-6 text-primary" />
              <div className="flex flex-col">
                <span className="font-bold text-primary">Maharaja Agrasen</span>
                <span className="text-xs text-muted-foreground">Agrawal Samaj</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Preserving the legacy of Maharaja Agrasen and celebrating the rich heritage of the Agrawal community.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Quick Links</h3>
            <div className="space-y-2">
              <Link
                href="/biography"
                className="block text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Biography
              </Link>
              <Link
                href="/community"
                className="block text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Community
              </Link>
              <Link
                href="/leaders"
                className="block text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Leaders
              </Link>
              <Link href="/events" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Events
              </Link>
            </div>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Resources</h3>
            <div className="space-y-2">
              <Link
                href="/resources"
                className="block text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Documents
              </Link>
              <Link
                href="/gallery"
                className="block text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Gallery
              </Link>
              <Link
                href="/contact"
                className="block text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Contact</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>info@agrawalsamaj.org</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>New Delhi, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © 2024 Maharaja Agrasen Heritage Foundation. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
