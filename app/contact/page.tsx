import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Mail, Phone, MapPin, Clock, Send, MessageSquare, Users, Building, Globe, Heart } from "lucide-react"

const contactInfo = [
  {
    title: "National Headquarters",
    address: "Agrasen Bhawan, Connaught Place, New Delhi - 110001",
    phone: "+91 11 2341 5678",
    email: "info@agrawalsamaj.org",
    hours: "Mon-Fri: 9:00 AM - 6:00 PM",
  },
  {
    title: "Mumbai Office",
    address: "Agrawal Samaj Bhawan, Dadar West, Mumbai - 400028",
    phone: "+91 22 2414 5678",
    email: "mumbai@agrawalsamaj.org",
    hours: "Mon-Sat: 10:00 AM - 7:00 PM",
  },
  {
    title: "Jaipur Office",
    address: "Agrawal Samaj Bhawan, C-Scheme, Jaipur - 302001",
    phone: "+91 141 2367 890",
    email: "jaipur@agrawalsamaj.org",
    hours: "Mon-Sat: 9:30 AM - 6:30 PM",
  },
]

const departments = [
  {
    name: "General Inquiries",
    email: "info@agrawalsamaj.org",
    phone: "+91 98765 43210",
    description: "For general questions and information about the community",
  },
  {
    name: "Event Management",
    email: "events@agrawalsamaj.org",
    phone: "+91 98765 43211",
    description: "For event registrations, sponsorships, and event-related queries",
  },
  {
    name: "Education Committee",
    email: "education@agrawalsamaj.org",
    phone: "+91 98765 43212",
    description: "For scholarship applications and educational programs",
  },
  {
    name: "Women's Wing",
    email: "women@agrawalsamaj.org",
    phone: "+91 98765 43213",
    description: "For women-specific programs and initiatives",
  },
  {
    name: "Youth Committee",
    email: "youth@agrawalsamaj.org",
    phone: "+91 98765 43214",
    description: "For youth programs, sports, and cultural activities",
  },
  {
    name: "Media & Publications",
    email: "media@agrawalsamaj.org",
    phone: "+91 98765 43215",
    description: "For media inquiries, publications, and press releases",
  },
]

const internationalOffices = [
  {
    country: "United States",
    city: "New York",
    contact: "+1 (555) 123-4567",
    email: "usa@agrawalsamaj.org",
  },
  {
    country: "United Kingdom",
    city: "London",
    contact: "+44 20 7123 4567",
    email: "uk@agrawalsamaj.org",
  },
  {
    country: "Canada",
    city: "Toronto",
    contact: "+1 (416) 123-4567",
    email: "canada@agrawalsamaj.org",
  },
  {
    country: "Australia",
    city: "Sydney",
    contact: "+61 2 1234 5678",
    email: "australia@agrawalsamaj.org",
  },
]

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-primary/10 via-background to-secondary/5">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <MessageSquare className="h-16 w-16 text-primary mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold text-balance mb-6">
              Get in <span className="text-primary">Touch</span>
            </h1>
            <p className="text-xl text-muted-foreground text-balance">
              Connect with us for any questions, suggestions, or to get involved with the Agrawal community. We're here
              to help and support you.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form and Info */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl flex items-center gap-3">
                  <Send className="h-6 w-6 text-primary" />
                  Send us a Message
                </CardTitle>
                <p className="text-muted-foreground">
                  Fill out the form below and we'll get back to you as soon as possible.
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" placeholder="Your first name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" placeholder="Your last name" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" placeholder="your.email@example.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" placeholder="+91 98765 43210" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="gotra">Gotra (Optional)</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your gotra" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="garg">Garg</SelectItem>
                        <SelectItem value="goyal">Goyal</SelectItem>
                        <SelectItem value="bansal">Bansal</SelectItem>
                        <SelectItem value="singhal">Singhal</SelectItem>
                        <SelectItem value="tingal">Tingal</SelectItem>
                        <SelectItem value="airan">Airan</SelectItem>
                        <SelectItem value="tayal">Tayal</SelectItem>
                        <SelectItem value="bhandal">Bhandal</SelectItem>
                        <SelectItem value="bindal">Bindal</SelectItem>
                        <SelectItem value="mittal">Mittal</SelectItem>
                        <SelectItem value="kansal">Kansal</SelectItem>
                        <SelectItem value="madhukar">Madhukar</SelectItem>
                        <SelectItem value="vijayvargia">Vijayvargia</SelectItem>
                        <SelectItem value="nagar">Nagar</SelectItem>
                        <SelectItem value="kuchhal">Kuchhal</SelectItem>
                        <SelectItem value="mangal">Mangal</SelectItem>
                        <SelectItem value="nagal">Nagal</SelectItem>
                        <SelectItem value="jindal">Jindal</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select subject" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="general">General Inquiry</SelectItem>
                        <SelectItem value="event">Event Related</SelectItem>
                        <SelectItem value="membership">Membership</SelectItem>
                        <SelectItem value="education">Education/Scholarship</SelectItem>
                        <SelectItem value="volunteer">Volunteer Opportunity</SelectItem>
                        <SelectItem value="feedback">Feedback/Suggestion</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" placeholder="Please describe your inquiry in detail..." rows={5} />
                </div>

                <Button className="w-full" size="lg">
                  <Send className="h-4 w-4 mr-2" />
                  Send Message
                </Button>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl flex items-center gap-3">
                    <Building className="h-6 w-6 text-primary" />
                    Our Offices
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {contactInfo.map((office, index) => (
                    <div key={index} className="p-4 bg-muted/50 rounded-lg">
                      <h3 className="font-semibold text-lg mb-3">{office.title}</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-start gap-2">
                          <MapPin className="h-4 w-4 text-primary mt-0.5" />
                          <span>{office.address}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4 text-primary" />
                          <span>{office.phone}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Mail className="h-4 w-4 text-primary" />
                          <span>{office.email}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-primary" />
                          <span>{office.hours}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-xl flex items-center gap-3">
                    <Heart className="h-5 w-5 text-primary" />
                    Emergency Support
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="p-4 bg-secondary/10 border border-secondary/20 rounded-lg">
                    <p className="font-semibold text-secondary mb-2">24/7 Community Helpline</p>
                    <div className="flex items-center gap-2 mb-2">
                      <Phone className="h-4 w-4 text-secondary" />
                      <span className="font-medium">+91 98765 43210</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      For urgent community support, medical emergencies, or crisis assistance.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Department Contacts */}
          <Card className="mt-12">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-3">
                <Users className="h-6 w-6 text-primary" />
                Department Contacts
              </CardTitle>
              <p className="text-muted-foreground">Reach out to specific departments for specialized assistance</p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {departments.map((dept, index) => (
                  <div key={index} className="p-4 bg-muted/30 rounded-lg">
                    <h3 className="font-semibold mb-2">{dept.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{dept.description}</p>
                    <div className="space-y-1 text-sm">
                      <div className="flex items-center gap-2">
                        <Mail className="h-3 w-3 text-primary" />
                        <span>{dept.email}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="h-3 w-3 text-primary" />
                        <span>{dept.phone}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* International Offices */}
          <Card className="mt-12">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-3">
                <Globe className="h-6 w-6 text-primary" />
                International Offices
              </CardTitle>
              <p className="text-muted-foreground">Connect with our international representatives around the world</p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {internationalOffices.map((office, index) => (
                  <div key={index} className="text-center p-4 bg-primary/5 rounded-lg">
                    <h3 className="font-semibold mb-1">{office.country}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{office.city}</p>
                    <div className="space-y-1 text-sm">
                      <div className="flex items-center justify-center gap-2">
                        <Phone className="h-3 w-3 text-primary" />
                        <span>{office.contact}</span>
                      </div>
                      <div className="flex items-center justify-center gap-2">
                        <Mail className="h-3 w-3 text-primary" />
                        <span className="text-xs">{office.email}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  )
}
