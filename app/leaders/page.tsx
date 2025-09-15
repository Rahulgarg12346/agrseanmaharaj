import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Users, Crown, Building, GraduationCap, Heart, Award, MapPin, Phone, Mail, Calendar } from "lucide-react"

const currentLeaders = [
  {
    name: "Shri Rajesh Agrawal",
    position: "National President",
    location: "New Delhi",
    phone: "+91 98765 43210",
    email: "president@agrawalsamaj.org",
    tenure: "2022-2025",
    achievements: [
      "Established 50+ educational institutions",
      "Led community welfare programs",
      "Promoted inter-gotra unity",
    ],
    gotra: "Garg",
  },
  {
    name: "Smt. Priya Bansal",
    position: "Vice President (Women's Wing)",
    location: "Mumbai",
    phone: "+91 98765 43211",
    email: "women@agrawalsamaj.org",
    tenure: "2023-2026",
    achievements: ["Women empowerment initiatives", "Skill development programs", "Healthcare awareness campaigns"],
    gotra: "Bansal",
  },
  {
    name: "Shri Amit Goyal",
    position: "General Secretary",
    location: "Jaipur",
    phone: "+91 98765 43212",
    email: "secretary@agrawalsamaj.org",
    tenure: "2022-2025",
    achievements: ["Digital transformation of samaj", "Youth engagement programs", "Cultural preservation efforts"],
    gotra: "Goyal",
  },
  {
    name: "Dr. Suresh Singhal",
    position: "Education Committee Head",
    location: "Bangalore",
    phone: "+91 98765 43213",
    email: "education@agrawalsamaj.org",
    tenure: "2021-2024",
    achievements: [
      "Scholarship programs for 10,000+ students",
      "Educational infrastructure development",
      "Research initiatives",
    ],
    gotra: "Singhal",
  },
  {
    name: "Shri Vikash Mittal",
    position: "Treasurer",
    location: "Ahmedabad",
    phone: "+91 98765 43214",
    email: "treasurer@agrawalsamaj.org",
    tenure: "2022-2025",
    achievements: ["Financial transparency initiatives", "Community fund management", "Investment advisory services"],
    gotra: "Mittal",
  },
  {
    name: "Smt. Kavita Jindal",
    position: "Cultural Affairs Head",
    location: "Chandigarh",
    phone: "+91 98765 43215",
    email: "culture@agrawalsamaj.org",
    tenure: "2023-2026",
    achievements: ["Cultural festival organization", "Heritage preservation projects", "Art and literature promotion"],
    gotra: "Jindal",
  },
]

const regionalLeaders = [
  { region: "North India", leader: "Shri Manoj Tayal", contact: "+91 98765 43220" },
  { region: "West India", leader: "Shri Deepak Airan", contact: "+91 98765 43221" },
  { region: "South India", leader: "Dr. Anita Tingal", contact: "+91 98765 43222" },
  { region: "East India", leader: "Shri Rohit Bhandal", contact: "+91 98765 43223" },
  { region: "Central India", leader: "Smt. Sunita Bindal", contact: "+91 98765 43224" },
  { region: "International", leader: "Shri Ashok Kansal", contact: "+1 555 123 4567" },
]

export default function LeadersPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-primary/10 via-background to-secondary/5">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <Crown className="h-16 w-16 text-primary mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold text-balance mb-6">
              Community <span className="text-primary">Leaders</span>
            </h1>
            <p className="text-xl text-muted-foreground text-balance">
              Dedicated individuals who serve the Agrawal Samaj with commitment, wisdom, and the spirit of Maharaja
              Agrasen's teachings
            </p>
          </div>
        </div>
      </section>

      {/* Current Leadership */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Current Office Bearers</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our elected leaders who guide the community with dedication and serve as custodians of our rich heritage
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {currentLeaders.map((leader, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader className="text-center">
                  <Avatar className="h-20 w-20 mx-auto mb-4">
                    <AvatarImage src={`/abstract-geometric-shapes.png?height=80&width=80&query=${leader.name}`} />
                    <AvatarFallback className="text-lg bg-primary/10 text-primary">
                      {leader.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <CardTitle className="text-lg">{leader.name}</CardTitle>
                  <Badge variant="secondary" className="mx-auto">
                    {leader.position}
                  </Badge>
                  <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                    <span>{leader.gotra} Gotra</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-primary" />
                      <span>{leader.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-primary" />
                      <span>Tenure: {leader.tenure}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-primary" />
                      <span>{leader.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-primary" />
                      <span className="text-xs">{leader.email}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm flex items-center gap-2">
                      <Award className="h-4 w-4 text-primary" />
                      Key Achievements
                    </h4>
                    <ul className="text-xs text-muted-foreground space-y-1">
                      {leader.achievements.map((achievement, i) => (
                        <li key={i} className="flex items-start gap-1">
                          <span className="text-primary mt-1">•</span>
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Regional Leadership */}
          <Card className="mb-12">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Building className="h-6 w-6 text-primary" />
                <CardTitle className="text-2xl">Regional Coordinators</CardTitle>
              </div>
              <p className="text-muted-foreground">
                Regional leaders who coordinate community activities across different geographical areas
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {regionalLeaders.map((regional, index) => (
                  <div key={index} className="p-4 bg-muted/50 rounded-lg">
                    <h4 className="font-semibold mb-2">{regional.region}</h4>
                    <p className="text-sm text-muted-foreground mb-2">{regional.leader}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Phone className="h-3 w-3" />
                      <span>{regional.contact}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Leadership Structure */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Users className="h-6 w-6 text-primary" />
                  <CardTitle>Organizational Structure</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-primary/5 rounded">
                    <span className="font-medium">National Executive</span>
                    <Badge variant="secondary">15 Members</Badge>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-muted/50 rounded">
                    <span className="font-medium">State Committees</span>
                    <Badge variant="secondary">28 States</Badge>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-muted/50 rounded">
                    <span className="font-medium">District Units</span>
                    <Badge variant="secondary">500+ Units</Badge>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-muted/50 rounded">
                    <span className="font-medium">Local Chapters</span>
                    <Badge variant="secondary">2000+ Chapters</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <GraduationCap className="h-6 w-6 text-primary" />
                  <CardTitle>Specialized Committees</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="p-3 bg-muted/50 rounded">
                    <h4 className="font-medium mb-1">Education Committee</h4>
                    <p className="text-sm text-muted-foreground">Scholarships, schools, and educational initiatives</p>
                  </div>
                  <div className="p-3 bg-muted/50 rounded">
                    <h4 className="font-medium mb-1">Women's Wing</h4>
                    <p className="text-sm text-muted-foreground">Women empowerment and family welfare programs</p>
                  </div>
                  <div className="p-3 bg-muted/50 rounded">
                    <h4 className="font-medium mb-1">Youth Committee</h4>
                    <p className="text-sm text-muted-foreground">Youth engagement and skill development</p>
                  </div>
                  <div className="p-3 bg-muted/50 rounded">
                    <h4 className="font-medium mb-1">Cultural Committee</h4>
                    <p className="text-sm text-muted-foreground">Heritage preservation and cultural activities</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Leadership */}
          <Card className="mt-12">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Heart className="h-6 w-6 text-primary" />
                <CardTitle className="text-2xl">Connect with Leadership</CardTitle>
              </div>
              <p className="text-muted-foreground">
                Our leaders are always available to serve the community and address your concerns
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-6 bg-primary/5 rounded-lg">
                  <Mail className="h-8 w-8 text-primary mx-auto mb-3" />
                  <h4 className="font-semibold mb-2">General Inquiries</h4>
                  <p className="text-sm text-muted-foreground mb-3">For general questions and information</p>
                  <Button variant="outline" size="sm">
                    info@agrawalsamaj.org
                  </Button>
                </div>
                <div className="text-center p-6 bg-secondary/5 rounded-lg">
                  <Phone className="h-8 w-8 text-secondary mx-auto mb-3" />
                  <h4 className="font-semibold mb-2">Emergency Support</h4>
                  <p className="text-sm text-muted-foreground mb-3">24/7 community support helpline</p>
                  <Button variant="outline" size="sm">
                    +91 98765 43210
                  </Button>
                </div>
                <div className="text-center p-6 bg-accent/5 rounded-lg">
                  <Users className="h-8 w-8 text-accent mx-auto mb-3" />
                  <h4 className="font-semibold mb-2">Join Leadership</h4>
                  <p className="text-sm text-muted-foreground mb-3">Volunteer and serve the community</p>
                  <Button variant="outline" size="sm">
                    Apply Now
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  )
}
