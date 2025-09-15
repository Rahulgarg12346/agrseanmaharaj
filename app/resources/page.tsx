import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BookOpen, Download, FileText, Video, ImageIcon, GraduationCap, Heart, Building, Crown } from "lucide-react"
import { ExternalLink } from "lucide-react" // Declare the ExternalLink variable

const documents = [
  {
    title: "Maharaja Agrasen: Life and Legacy",
    type: "Biography",
    format: "PDF",
    size: "2.5 MB",
    description: "Comprehensive biography covering the life, teachings, and impact of Maharaja Agrasen",
    downloadUrl: "#",
    category: "Historical",
  },
  {
    title: "18 Gotras: Origins and Significance",
    type: "Research Paper",
    format: "PDF",
    size: "1.8 MB",
    description: "Detailed study of the 18 gotras, their origins, meanings, and cultural significance",
    downloadUrl: "#",
    category: "Cultural",
  },
  {
    title: "Agrawal Community Constitution",
    type: "Official Document",
    format: "PDF",
    size: "3.2 MB",
    description: "Official constitution and bylaws governing the Agrawal Samaj organization",
    downloadUrl: "#",
    category: "Legal",
  },
  {
    title: "Annual Report 2023",
    type: "Report",
    format: "PDF",
    size: "4.1 MB",
    description: "Comprehensive annual report covering community activities, finances, and achievements",
    downloadUrl: "#",
    category: "Administrative",
  },
  {
    title: "Scholarship Application Form",
    type: "Form",
    format: "PDF",
    size: "0.5 MB",
    description: "Application form for educational scholarships and financial assistance programs",
    downloadUrl: "#",
    category: "Education",
  },
  {
    title: "Event Organization Guidelines",
    type: "Guidelines",
    format: "PDF",
    size: "1.2 MB",
    description: "Complete guidelines for organizing community events and celebrations",
    downloadUrl: "#",
    category: "Administrative",
  },
]

const videos = [
  {
    title: "Maharaja Agrasen Documentary",
    duration: "45:30",
    description: "Complete documentary on the life and teachings of Maharaja Agrasen",
    thumbnail: "/placeholder.svg?key=doc1",
    category: "Documentary",
  },
  {
    title: "Agrawal Heritage and Traditions",
    duration: "28:15",
    description: "Exploring the rich cultural heritage and traditions of the Agrawal community",
    thumbnail: "/placeholder.svg?key=heritage",
    category: "Cultural",
  },
  {
    title: "Community Success Stories",
    duration: "35:20",
    description: "Inspiring stories of successful Agrawal entrepreneurs and leaders",
    thumbnail: "/placeholder.svg?key=success",
    category: "Inspirational",
  },
  {
    title: "Festival Celebrations Compilation",
    duration: "22:45",
    description: "Highlights from various community festivals and celebrations",
    thumbnail: "/placeholder.svg?key=festivals",
    category: "Cultural",
  },
]

const links = [
  {
    title: "Agrasen Institute of Technology",
    url: "https://ait.ac.in",
    description: "Premier educational institution established by the Agrawal community",
    category: "Education",
  },
  {
    title: "Maharaja Agrasen Hospital",
    url: "https://agrasen.org",
    description: "Healthcare institution serving the community and society",
    category: "Healthcare",
  },
  {
    title: "Agrawal Samaj Charitable Trust",
    url: "#",
    description: "Charitable organization working for community welfare and development",
    category: "Charity",
  },
  {
    title: "International Agrawal Federation",
    url: "#",
    description: "Global organization connecting Agrawal communities worldwide",
    category: "International",
  },
  {
    title: "Agrawal Business Directory",
    url: "#",
    description: "Comprehensive directory of Agrawal-owned businesses and enterprises",
    category: "Business",
  },
  {
    title: "Youth Development Programs",
    url: "#",
    description: "Programs and initiatives for youth development and skill building",
    category: "Youth",
  },
]

const categories = [
  { name: "Historical", count: 8, icon: Crown },
  { name: "Cultural", count: 12, icon: Heart },
  { name: "Educational", count: 15, icon: GraduationCap },
  { name: "Administrative", count: 6, icon: Building },
  { name: "Legal", count: 4, icon: FileText },
]

export default function ResourcesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-primary/10 via-background to-secondary/5">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <BookOpen className="h-16 w-16 text-primary mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold text-balance mb-6">
              Community <span className="text-primary">Resources</span>
            </h1>
            <p className="text-xl text-muted-foreground text-balance">
              Access a comprehensive collection of documents, videos, forms, and links related to Maharaja Agrasen and
              the Agrawal community heritage
            </p>
          </div>
        </div>
      </section>

      {/* Resources Content */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <Tabs defaultValue="documents" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-8">
              <TabsTrigger value="documents">Documents</TabsTrigger>
              <TabsTrigger value="videos">Videos</TabsTrigger>
              <TabsTrigger value="links">Useful Links</TabsTrigger>
              <TabsTrigger value="forms">Forms</TabsTrigger>
            </TabsList>

            <TabsContent value="documents" className="space-y-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-4">Document Library</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Browse and download important documents, research papers, and official publications
                </p>
              </div>

              {/* Search and Filters */}
              <Card>
                <CardContent className="pt-6">
                  <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1">
                      <Input placeholder="Search documents..." className="w-full" />
                    </div>
                    <Select>
                      <SelectTrigger className="w-full md:w-48">
                        <SelectValue placeholder="Category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Categories</SelectItem>
                        <SelectItem value="historical">Historical</SelectItem>
                        <SelectItem value="cultural">Cultural</SelectItem>
                        <SelectItem value="legal">Legal</SelectItem>
                        <SelectItem value="administrative">Administrative</SelectItem>
                        <SelectItem value="education">Education</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select>
                      <SelectTrigger className="w-full md:w-48">
                        <SelectValue placeholder="Format" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Formats</SelectItem>
                        <SelectItem value="pdf">PDF</SelectItem>
                        <SelectItem value="doc">DOC</SelectItem>
                        <SelectItem value="ppt">PPT</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              {/* Categories */}
              <div className="flex flex-wrap gap-4 justify-center mb-8">
                {categories.map((category) => (
                  <Badge key={category.name} variant="secondary" className="flex items-center gap-2 px-4 py-2">
                    <category.icon className="h-4 w-4" />
                    {category.name} ({category.count})
                  </Badge>
                ))}
              </div>

              {/* Documents Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {documents.map((doc, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="outline">{doc.category}</Badge>
                            <Badge variant="secondary">{doc.format}</Badge>
                          </div>
                          <CardTitle className="text-lg">{doc.title}</CardTitle>
                          <p className="text-sm text-muted-foreground mt-1">{doc.type}</p>
                        </div>
                        <ImageIcon className="h-8 w-8 text-primary" />
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm text-muted-foreground">{doc.description}</p>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>Size: {doc.size}</span>
                        <span>Format: {doc.format}</span>
                      </div>
                      <Button className="w-full" size="sm">
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="videos" className="space-y-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-4">Video Library</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Watch documentaries, cultural programs, and educational content about our community
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {videos.map((video, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <div className="relative">
                      <img
                        src={video.thumbnail || "/placeholder.svg"}
                        alt={video.title}
                        className="w-full h-48 object-cover rounded-t-lg"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/30 rounded-t-lg">
                        <Button size="lg" className="rounded-full w-16 h-16">
                          <Video className="h-8 w-8" />
                        </Button>
                      </div>
                      <div className="absolute bottom-4 right-4">
                        <Badge variant="secondary" className="bg-black/70 text-white">
                          {video.duration}
                        </Badge>
                      </div>
                      <div className="absolute top-4 left-4">
                        <Badge variant="secondary" className="bg-primary/90 text-white">
                          {video.category}
                        </Badge>
                      </div>
                    </div>
                    <CardHeader>
                      <CardTitle className="text-lg">{video.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-4">{video.description}</p>
                      <Button className="w-full">
                        <Video className="h-4 w-4 mr-2" />
                        Watch Now
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="links" className="space-y-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-4">Useful Links</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Quick access to important websites, institutions, and organizations related to our community
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {links.map((link, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <Badge variant="outline" className="mb-2">
                            {link.category}
                          </Badge>
                          <CardTitle className="text-lg">{link.title}</CardTitle>
                        </div>
                        <ExternalLink className="h-5 w-5 text-primary" />
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm text-muted-foreground">{link.description}</p>
                      <Button variant="outline" className="w-full bg-transparent" size="sm">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Visit Website
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="forms" className="space-y-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-4">Forms & Applications</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Download and submit various forms for memberships, scholarships, and community services
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  {
                    title: "Membership Application",
                    description: "Apply for community membership and registration",
                    type: "Application Form",
                  },
                  {
                    title: "Scholarship Application",
                    description: "Apply for educational scholarships and financial aid",
                    type: "Education Form",
                  },
                  {
                    title: "Event Registration",
                    description: "Register for upcoming community events and programs",
                    type: "Registration Form",
                  },
                  {
                    title: "Volunteer Application",
                    description: "Join as a volunteer for community service activities",
                    type: "Volunteer Form",
                  },
                  {
                    title: "Business Directory Listing",
                    description: "List your business in the community directory",
                    type: "Business Form",
                  },
                  {
                    title: "Feedback & Suggestions",
                    description: "Share your feedback and suggestions for improvement",
                    type: "Feedback Form",
                  },
                ].map((form, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <Badge variant="outline" className="mb-2">
                            {form.type}
                          </Badge>
                          <CardTitle className="text-lg">{form.title}</CardTitle>
                        </div>
                        <ImageIcon className="h-6 w-6 text-primary" />
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm text-muted-foreground">{form.description}</p>
                      <div className="flex gap-2">
                        <Button size="sm" className="flex-1">
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </Button>
                        <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                          Fill Online
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>

          {/* Resource Statistics */}
          <Card className="mt-16">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-3">
                <BookOpen className="h-6 w-6 text-primary" />
                Resource Statistics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">150+</div>
                  <div className="text-sm text-muted-foreground">Documents</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">50+</div>
                  <div className="text-sm text-muted-foreground">Videos</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">25+</div>
                  <div className="text-sm text-muted-foreground">Forms</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">100+</div>
                  <div className="text-sm text-muted-foreground">Useful Links</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contribution Call to Action */}
          <Card className="mt-12 bg-primary/5">
            <CardContent className="text-center py-12">
              <Heart className="h-16 w-16 text-primary mx-auto mb-6" />
              <h3 className="text-2xl font-bold mb-4">Contribute to Our Resource Library</h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Help us expand our collection by sharing historical documents, photos, videos, or other valuable
                resources related to our community heritage.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg">Submit Resources</Button>
                <Button variant="outline" size="lg">
                  Suggest Content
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
