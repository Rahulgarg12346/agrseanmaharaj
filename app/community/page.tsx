import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Users,
  Globe,
  Heart,
  BookOpen,
  Star,
  Building,
  Handshake,
  GraduationCap,
  Coins,
  TreePine,
  Crown,
} from "lucide-react"

export default function CommunityPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-primary/10 via-background to-secondary/5">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <Users className="h-16 w-16 text-primary mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold text-balance mb-6">
              The <span className="text-primary">Agrawal Samaj</span>
            </h1>
            <p className="text-xl text-muted-foreground text-balance">
              A vibrant community united by the timeless values of Maharaja Agrasen, spanning across the globe while
              preserving ancient traditions and fostering modern progress
            </p>
          </div>
        </div>
      </section>

      {/* Community Overview */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Heritage & Identity</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                The Agrawal Samaj represents one of India's most influential and prosperous communities, tracing its
                roots back to the legendary Maharaja Agrasen. With over 100 million members worldwide, the community has
                maintained its core values while adapting to modern times.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Known for their business acumen, philanthropic spirit, and commitment to education, Agrawals have made
                significant contributions to India's economic and social development. The community's success is built
                on the foundation of unity, mutual support, and adherence to dharmic principles.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-primary/5 rounded-lg">
                  <div className="text-2xl font-bold text-primary">100M+</div>
                  <div className="text-sm text-muted-foreground">Global Members</div>
                </div>
                <div className="text-center p-4 bg-secondary/5 rounded-lg">
                  <div className="text-2xl font-bold text-secondary">18</div>
                  <div className="text-sm text-muted-foreground">Traditional Gotras</div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Crown className="h-6 w-6 text-primary" />
                    <CardTitle>Core Values</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Heart className="h-5 w-5 text-primary" />
                    <span className="text-sm">Ahimsa (Non-violence)</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users className="h-5 w-5 text-primary" />
                    <span className="text-sm">Social Equality</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Handshake className="h-5 w-5 text-primary" />
                    <span className="text-sm">Unity & Brotherhood</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <GraduationCap className="h-5 w-5 text-primary" />
                    <span className="text-sm">Education & Knowledge</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* The 18 Gotras Section */}
          <Card className="mb-12">
            <CardHeader>
              <div className="flex items-center gap-3">
                <TreePine className="h-6 w-6 text-primary" />
                <CardTitle className="text-2xl">The 18 Sacred Gotras</CardTitle>
              </div>
              <p className="text-muted-foreground">
                The traditional lineages established by Maharaja Agrasen, each with its unique history and contributions
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {[
                  { name: "Garg", meaning: "Scholar" },
                  { name: "Goyal", meaning: "Protector" },
                  { name: "Bansal", meaning: "Merchant" },
                  { name: "Singhal", meaning: "Lion-hearted" },
                  { name: "Tingal", meaning: "Swift" },
                  { name: "Airan", meaning: "Noble" },
                  { name: "Tayal", meaning: "Oil merchant" },
                  { name: "Bhandal", meaning: "Treasurer" },
                  { name: "Bindal", meaning: "Binder" },
                  { name: "Mittal", meaning: "Friend" },
                  { name: "Kansal", meaning: "Bronze worker" },
                  { name: "Madhukar", meaning: "Honey maker" },
                  { name: "Vijayvargia", meaning: "Victorious" },
                  { name: "Nagar", meaning: "City dweller" },
                  { name: "Kuchhal", meaning: "Skilled" },
                  { name: "Mangal", meaning: "Auspicious" },
                  { name: "Nagal", meaning: "Serpent" },
                  { name: "Jindal", meaning: "Life giver" },
                ].map((gotra) => (
                  <div
                    key={gotra.name}
                    className="text-center p-3 bg-muted/50 rounded-lg hover:bg-primary/5 transition-colors"
                  >
                    <Badge variant="secondary" className="mb-2 w-full justify-center">
                      {gotra.name}
                    </Badge>
                    <p className="text-xs text-muted-foreground">{gotra.meaning}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Traditions & Customs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Star className="h-6 w-6 text-primary" />
                  <CardTitle>Festivals & Celebrations</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h4 className="font-semibold">Agrasen Jayanti</h4>
                  <p className="text-sm text-muted-foreground">
                    Annual celebration of Maharaja Agrasen's birth, marked by community gatherings and charitable
                    activities.
                  </p>
                </div>
                <Separator />
                <div className="space-y-2">
                  <h4 className="font-semibold">Diwali & Govardhan Puja</h4>
                  <p className="text-sm text-muted-foreground">
                    Traditional Hindu festivals celebrated with special emphasis on community unity and prosperity.
                  </p>
                </div>
                <Separator />
                <div className="space-y-2">
                  <h4 className="font-semibold">Samaj Milan</h4>
                  <p className="text-sm text-muted-foreground">
                    Regular community meetings to discuss welfare activities and maintain social bonds.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <BookOpen className="h-6 w-6 text-primary" />
                  <CardTitle>Cultural Practices</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h4 className="font-semibold">Marriage Traditions</h4>
                  <p className="text-sm text-muted-foreground">
                    Elaborate ceremonies emphasizing family unity and the continuation of cultural values.
                  </p>
                </div>
                <Separator />
                <div className="space-y-2">
                  <h4 className="font-semibold">Business Ethics</h4>
                  <p className="text-sm text-muted-foreground">
                    Emphasis on honest trade practices, fair dealing, and community support in business ventures.
                  </p>
                </div>
                <Separator />
                <div className="space-y-2">
                  <h4 className="font-semibold">Philanthropy</h4>
                  <p className="text-sm text-muted-foreground">
                    Strong tradition of charitable giving, education support, and community welfare initiatives.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Global Presence */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <Globe className="h-6 w-6 text-primary" />
                <CardTitle className="text-2xl">Global Presence</CardTitle>
              </div>
              <p className="text-muted-foreground">
                The Agrawal community has established a strong presence worldwide while maintaining cultural roots
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-3">
                  <h4 className="font-semibold flex items-center gap-2">
                    <Building className="h-5 w-5 text-primary" />
                    Major Centers
                  </h4>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div>• Delhi & NCR - 15M+ members</div>
                    <div>• Mumbai & Maharashtra - 12M+ members</div>
                    <div>• Rajasthan - 10M+ members</div>
                    <div>• Gujarat - 8M+ members</div>
                  </div>
                </div>
                <div className="space-y-3">
                  <h4 className="font-semibold flex items-center gap-2">
                    <Globe className="h-5 w-5 text-primary" />
                    International
                  </h4>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div>• United States - 500K+ members</div>
                    <div>• United Kingdom - 200K+ members</div>
                    <div>• Canada - 150K+ members</div>
                    <div>• Australia - 100K+ members</div>
                  </div>
                </div>
                <div className="space-y-3">
                  <h4 className="font-semibold flex items-center gap-2">
                    <Coins className="h-5 w-5 text-primary" />
                    Economic Impact
                  </h4>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div>• 30% of India's business community</div>
                    <div>• Major contributors to GDP</div>
                    <div>• Leading in manufacturing & trade</div>
                    <div>• Significant charitable contributions</div>
                  </div>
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
