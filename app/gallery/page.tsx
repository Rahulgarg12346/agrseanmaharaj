import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"
import {
  Camera,
  Calendar,
  MapPin,
  Users,
  Crown,
  Star,
  Heart,
  BookOpen,
  Music,
  GraduationCap,
  Play,
  Download,
  Share2,
} from "lucide-react"

const photoGalleries = [
  {
    id: 1,
    title: "Maharaja Agrasen Jayanti 2023",
    date: "2023-10-15",
    location: "New Delhi",
    category: "Festival",
    photos: 45,
    description: "Grand celebration of Maharaja Agrasen's birth anniversary with thousands of community members",
    coverImage: "/placeholder-nihhs.png",
  },
  {
    id: 2,
    title: "Agrawal Business Summit 2023",
    date: "2023-11-20",
    location: "Mumbai",
    category: "Business",
    photos: 32,
    description: "Annual business summit bringing together entrepreneurs and industry leaders",
    coverImage: "/placeholder-0lfub.png",
  },
  {
    id: 3,
    title: "Cultural Festival 2023",
    date: "2023-12-05",
    location: "Jaipur",
    category: "Cultural",
    photos: 67,
    description: "Vibrant cultural performances showcasing traditional dance, music, and art",
    coverImage: "/placeholder-qz6uy.png",
  },
  {
    id: 4,
    title: "Community Service Drive",
    date: "2023-09-15",
    location: "Multiple Cities",
    category: "Service",
    photos: 89,
    description: "Community members engaged in various charitable and service activities",
    coverImage: "/placeholder-usvtb.png",
  },
  {
    id: 5,
    title: "Youth Sports Tournament",
    date: "2023-08-20",
    location: "Chandigarh",
    category: "Sports",
    photos: 54,
    description: "Inter-gotra sports competition promoting fitness and community bonding",
    coverImage: "/placeholder-9wpee.png",
  },
  {
    id: 6,
    title: "Educational Awards Ceremony",
    date: "2023-07-10",
    location: "Bangalore",
    category: "Education",
    photos: 28,
    description: "Recognition ceremony for academic achievers and scholarship recipients",
    coverImage: "/placeholder-h0w6o.png",
  },
]

const videoGalleries = [
  {
    id: 1,
    title: "Maharaja Agrasen Documentary",
    duration: "45:30",
    category: "Documentary",
    description: "Comprehensive documentary on the life and legacy of Maharaja Agrasen",
    thumbnail: "/placeholder-awqp9.png",
  },
  {
    id: 2,
    title: "Community Anthem Performance",
    duration: "8:45",
    category: "Cultural",
    description: "Beautiful rendition of the Agrawal community anthem by local artists",
    thumbnail: "/placeholder-41w5o.png",
  },
  {
    id: 3,
    title: "Business Success Stories",
    duration: "25:15",
    category: "Business",
    description: "Inspiring stories of successful Agrawal entrepreneurs and their journeys",
    thumbnail: "/placeholder-gczk1.png",
  },
  {
    id: 4,
    title: "Traditional Dance Performances",
    duration: "12:30",
    category: "Cultural",
    description: "Classical and folk dance performances from various community events",
    thumbnail: "/placeholder-pmpqq.png",
  },
]

const historicalImages = [
  {
    title: "Ancient Agroha Excavations",
    description: "Archaeological findings from the ancient city of Agroha",
    image: "/placeholder-321tm.png",
  },
  {
    title: "Historical Manuscripts",
    description: "Ancient texts and manuscripts mentioning Maharaja Agrasen",
    image: "/placeholder-g61wq.png",
  },
  {
    title: "Traditional Architecture",
    description: "Architectural heritage of Agrawal community buildings",
    image: "/placeholder-5hy1k.png",
  },
  {
    title: "Heritage Artifacts",
    description: "Historical artifacts and relics from Agrawal heritage",
    image: "/placeholder-daex4.png",
  },
]

const categories = [
  { name: "Festival", icon: Star, count: 12 },
  { name: "Business", icon: Users, count: 8 },
  { name: "Cultural", icon: Music, count: 15 },
  { name: "Service", icon: Heart, count: 10 },
  { name: "Sports", icon: Crown, count: 6 },
  { name: "Education", icon: GraduationCap, count: 9 },
]

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-primary/10 via-background to-secondary/5">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <Camera className="h-16 w-16 text-primary mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold text-balance mb-6">
              Community <span className="text-primary">Gallery</span>
            </h1>
            <p className="text-xl text-muted-foreground text-balance">
              Capturing precious moments, preserving our heritage, and celebrating the vibrant spirit of the Agrawal
              community through visual storytelling
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Content */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <Tabs defaultValue="photos" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger value="photos">Photo Gallery</TabsTrigger>
              <TabsTrigger value="videos">Video Gallery</TabsTrigger>
              <TabsTrigger value="heritage">Heritage Collection</TabsTrigger>
            </TabsList>

            <TabsContent value="photos" className="space-y-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-4">Photo Gallery</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Browse through our extensive collection of photographs from community events, celebrations, and
                  gatherings
                </p>
              </div>

              {/* Category Filters */}
              <div className="flex flex-wrap gap-4 justify-center mb-8">
                {categories.map((category) => (
                  <Badge key={category.name} variant="secondary" className="flex items-center gap-2 px-4 py-2">
                    <category.icon className="h-4 w-4" />
                    {category.name} ({category.count})
                  </Badge>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {photoGalleries.map((gallery) => (
                  <Dialog key={gallery.id}>
                    <DialogTrigger asChild>
                      <Card className="cursor-pointer hover:shadow-lg transition-shadow group">
                        <div className="relative overflow-hidden">
                          <img
                            src={gallery.coverImage || "/placeholder.svg"}
                            alt={gallery.title}
                            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute top-4 right-4">
                            <Badge variant="secondary" className="bg-black/70 text-white">
                              {gallery.photos} photos
                            </Badge>
                          </div>
                          <div className="absolute top-4 left-4">
                            <Badge variant="secondary" className={`bg-primary/90 text-white`}>
                              {gallery.category}
                            </Badge>
                          </div>
                        </div>
                        <CardHeader>
                          <CardTitle className="text-lg">{gallery.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <p className="text-sm text-muted-foreground">{gallery.description}</p>
                          <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <div className="flex items-center gap-2">
                              <Calendar className="h-3 w-3" />
                              <span>{new Date(gallery.date).toLocaleDateString("en-IN")}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <MapPin className="h-3 w-3" />
                              <span>{gallery.location}</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl">
                      <div className="space-y-4">
                        <div className="text-center">
                          <h3 className="text-2xl font-bold mb-2">{gallery.title}</h3>
                          <p className="text-muted-foreground">{gallery.description}</p>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                          {Array.from({ length: Math.min(gallery.photos, 9) }).map((_, index) => (
                            <img
                              key={index}
                              src={`/abstract-geometric-shapes.png?height=200&width=200&query=${gallery.title} photo ${index + 1}`}
                              alt={`${gallery.title} - Photo ${index + 1}`}
                              className="w-full h-32 object-cover rounded-lg"
                            />
                          ))}
                        </div>
                        <div className="flex justify-center gap-4">
                          <Button size="sm">
                            <Download className="h-4 w-4 mr-2" />
                            Download All
                          </Button>
                          <Button variant="outline" size="sm">
                            <Share2 className="h-4 w-4 mr-2" />
                            Share Gallery
                          </Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="videos" className="space-y-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-4">Video Gallery</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Watch inspiring videos, documentaries, and recorded events from our community
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {videoGalleries.map((video) => (
                  <Card key={video.id} className="hover:shadow-lg transition-shadow">
                    <div className="relative">
                      <img
                        src={video.thumbnail || "/placeholder.svg"}
                        alt={video.title}
                        className="w-full h-48 object-cover rounded-t-lg"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/30 rounded-t-lg">
                        <Button size="lg" className="rounded-full w-16 h-16">
                          <Play className="h-8 w-8" />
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
                      <div className="flex gap-2">
                        <Button size="sm" className="flex-1">
                          <Play className="h-4 w-4 mr-2" />
                          Watch Now
                        </Button>
                        <Button variant="outline" size="sm">
                          <Share2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="heritage" className="space-y-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-4">Heritage Collection</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Explore historical artifacts, ancient manuscripts, and archaeological findings related to Maharaja
                  Agrasen and our community's rich past
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {historicalImages.map((item, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <div className="relative overflow-hidden">
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.title}
                        className="w-full h-64 object-cover"
                      />
                    </div>
                    <CardHeader>
                      <CardTitle className="text-lg">{item.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="bg-primary/5">
                <CardContent className="text-center py-12">
                  <BookOpen className="h-16 w-16 text-primary mx-auto mb-6" />
                  <h3 className="text-2xl font-bold mb-4">Contribute to Our Heritage</h3>
                  <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                    Do you have historical photographs, documents, or artifacts related to our community? Help us
                    preserve our heritage by sharing them with us.
                  </p>
                  <Button size="lg">Submit Heritage Content</Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Statistics */}
          <Card className="mt-16">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Camera className="h-6 w-6 text-primary" />
                <CardTitle className="text-2xl">Gallery Statistics</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">2,500+</div>
                  <div className="text-sm text-muted-foreground">Total Photos</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">150+</div>
                  <div className="text-sm text-muted-foreground">Video Content</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">50+</div>
                  <div className="text-sm text-muted-foreground">Events Covered</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">25+</div>
                  <div className="text-sm text-muted-foreground">Heritage Items</div>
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
