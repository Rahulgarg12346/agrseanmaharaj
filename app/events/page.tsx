import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, MapPin, Clock, Users, Star, Crown, Heart, Music, GraduationCap, Handshake } from "lucide-react"

const upcomingEvents = [
  {
    id: 1,
    title: "Maharaja Agrasen Jayanti Celebration",
    date: "2024-10-15",
    time: "10:00 AM - 6:00 PM",
    location: "Agrasen Bhawan, New Delhi",
    type: "Festival",
    description:
      "Grand celebration of Maharaja Agrasen's birth anniversary with cultural programs, community feast, and charitable activities.",
    attendees: 5000,
    organizer: "Delhi Agrawal Samaj",
    highlights: ["Cultural performances", "Community feast", "Charity drive", "Youth competitions"],
    registrationRequired: true,
  },
  {
    id: 2,
    title: "Agrawal Business Summit 2024",
    date: "2024-11-20",
    time: "9:00 AM - 5:00 PM",
    location: "Hotel Taj Palace, Mumbai",
    type: "Business",
    description:
      "Annual business summit bringing together Agrawal entrepreneurs, industry leaders, and young professionals for networking and knowledge sharing.",
    attendees: 1500,
    organizer: "Agrawal Business Association",
    highlights: ["Keynote speeches", "Panel discussions", "Networking sessions", "Awards ceremony"],
    registrationRequired: true,
  },
  {
    id: 3,
    title: "Youth Cultural Festival",
    date: "2024-12-05",
    time: "4:00 PM - 10:00 PM",
    location: "Community Center, Jaipur",
    type: "Cultural",
    description:
      "A vibrant festival showcasing the talents of young community members through dance, music, drama, and art competitions.",
    attendees: 800,
    organizer: "Agrawal Youth Committee",
    highlights: ["Dance competitions", "Music performances", "Art exhibitions", "Traditional games"],
    registrationRequired: false,
  },
  {
    id: 4,
    title: "Educational Scholarship Distribution",
    date: "2024-12-15",
    time: "11:00 AM - 2:00 PM",
    location: "Agrasen Education Center, Bangalore",
    type: "Education",
    description:
      "Annual ceremony to distribute scholarships to deserving students from the community, promoting education and academic excellence.",
    attendees: 300,
    organizer: "Agrasen Education Foundation",
    highlights: ["Scholarship awards", "Student recognition", "Educational guidance", "Motivational talks"],
    registrationRequired: false,
  },
]

const pastEvents = [
  {
    title: "Diwali Community Celebration 2023",
    date: "2023-11-12",
    location: "Community Hall, Ahmedabad",
    attendees: 2000,
    highlights: ["Traditional rangoli competition", "Community dinner", "Cultural performances"],
  },
  {
    title: "Annual Charity Drive 2023",
    date: "2023-09-15",
    location: "Multiple locations across India",
    attendees: 10000,
    highlights: ["Food distribution", "Medical camps", "Educational material donation"],
  },
  {
    title: "Inter-Gotra Sports Tournament",
    date: "2023-08-20",
    location: "Sports Complex, Chandigarh",
    attendees: 1200,
    highlights: ["Cricket matches", "Volleyball tournament", "Traditional games"],
  },
]

const eventTypes = [
  { name: "Festival", icon: Star, color: "bg-yellow-100 text-yellow-800" },
  { name: "Business", icon: Handshake, color: "bg-blue-100 text-blue-800" },
  { name: "Cultural", icon: Music, color: "bg-purple-100 text-purple-800" },
  { name: "Education", icon: GraduationCap, color: "bg-green-100 text-green-800" },
]

export default function EventsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-primary/10 via-background to-secondary/5">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <Calendar className="h-16 w-16 text-primary mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold text-balance mb-6">
              Community <span className="text-primary">Events</span>
            </h1>
            <p className="text-xl text-muted-foreground text-balance">
              Join us in celebrating our heritage, fostering connections, and building a stronger community through
              meaningful gatherings and activities
            </p>
          </div>
        </div>
      </section>

      {/* Events Content */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <Tabs defaultValue="upcoming" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="upcoming">Upcoming Events</TabsTrigger>
              <TabsTrigger value="past">Past Events</TabsTrigger>
            </TabsList>

            <TabsContent value="upcoming" className="space-y-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-4">Upcoming Events</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Mark your calendars and join us for these exciting upcoming community events
                </p>
              </div>

              {/* Event Type Filters */}
              <div className="flex flex-wrap gap-4 justify-center mb-8">
                {eventTypes.map((type) => (
                  <Badge key={type.name} variant="secondary" className="flex items-center gap-2 px-4 py-2">
                    <type.icon className="h-4 w-4" />
                    {type.name}
                  </Badge>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {upcomingEvents.map((event) => (
                  <Card key={event.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge
                              variant="secondary"
                              className={
                                eventTypes.find((t) => t.name === event.type)?.color || "bg-gray-100 text-gray-800"
                              }
                            >
                              {event.type}
                            </Badge>
                            {event.registrationRequired && (
                              <Badge variant="outline" className="text-xs">
                                Registration Required
                              </Badge>
                            )}
                          </div>
                          <CardTitle className="text-xl mb-2">{event.title}</CardTitle>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-muted-foreground text-sm leading-relaxed">{event.description}</p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-primary" />
                          <span>{new Date(event.date).toLocaleDateString("en-IN")}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-primary" />
                          <span>{event.time}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-primary" />
                          <span>{event.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4 text-primary" />
                          <span>{event.attendees.toLocaleString()} expected</span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <h4 className="font-semibold text-sm">Event Highlights:</h4>
                        <div className="flex flex-wrap gap-2">
                          {event.highlights.map((highlight, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {highlight}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-4">
                        <div className="text-xs text-muted-foreground">
                          Organized by: <span className="font-medium">{event.organizer}</span>
                        </div>
                        <Button size="sm" className="text-xs">
                          {event.registrationRequired ? "Register Now" : "Learn More"}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="past" className="space-y-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-4">Past Events</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Celebrating our successful community gatherings and their impact
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {pastEvents.map((event, index) => (
                  <Card key={index} className="hover:shadow-md transition-shadow">
                    <CardHeader>
                      <CardTitle className="text-lg">{event.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-primary" />
                          <span>{new Date(event.date).toLocaleDateString("en-IN")}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-primary" />
                          <span>{event.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4 text-primary" />
                          <span>{event.attendees.toLocaleString()} attendees</span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <h4 className="font-semibold text-sm">Highlights:</h4>
                        <ul className="text-xs text-muted-foreground space-y-1">
                          {event.highlights.map((highlight, i) => (
                            <li key={i} className="flex items-start gap-1">
                              <span className="text-primary mt-1">•</span>
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>

          {/* Event Categories */}
          <Card className="mt-16">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Crown className="h-6 w-6 text-primary" />
                <CardTitle className="text-2xl">Event Categories</CardTitle>
              </div>
              <p className="text-muted-foreground">
                Our diverse range of events cater to all aspects of community life and engagement
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center p-6 bg-yellow-50 rounded-lg">
                  <Star className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Religious Festivals</h3>
                  <p className="text-sm text-muted-foreground">
                    Celebrating traditional festivals and religious observances with community participation
                  </p>
                </div>
                <div className="text-center p-6 bg-blue-50 rounded-lg">
                  <Handshake className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Business Events</h3>
                  <p className="text-sm text-muted-foreground">
                    Networking opportunities, business summits, and entrepreneurship development programs
                  </p>
                </div>
                <div className="text-center p-6 bg-purple-50 rounded-lg">
                  <Music className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Cultural Programs</h3>
                  <p className="text-sm text-muted-foreground">
                    Showcasing our rich heritage through music, dance, art, and literary events
                  </p>
                </div>
                <div className="text-center p-6 bg-green-50 rounded-lg">
                  <GraduationCap className="h-12 w-12 text-green-600 mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Educational Events</h3>
                  <p className="text-sm text-muted-foreground">
                    Scholarship distributions, educational seminars, and academic recognition ceremonies
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Call to Action */}
          <Card className="mt-12 bg-primary/5">
            <CardContent className="text-center py-12">
              <Heart className="h-16 w-16 text-primary mx-auto mb-6" />
              <h3 className="text-2xl font-bold mb-4">Join Our Community Events</h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Stay connected with your community and be part of our rich cultural heritage. Subscribe to our event
                updates and never miss an important gathering.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg">Subscribe to Updates</Button>
                <Button variant="outline" size="lg">
                  Organize an Event
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  )
}
