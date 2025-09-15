import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Crown, Users, Calendar, BookOpen, ArrowRight, Heart, Shield } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-br from-primary/10 via-background to-secondary/5">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <Crown className="h-16 w-16 text-primary mx-auto mb-4" />
              <Badge variant="secondary" className="mb-4">
                Legendary King & Social Reformer
              </Badge>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-balance mb-6">
              <span className="text-primary">Maharaja Agrasen</span>
              <br />
              <span className="text-foreground">Legacy Lives On</span>
            </h1>
            <p className="text-xl text-muted-foreground text-balance mb-8 max-w-3xl mx-auto">
              Discover the inspiring story of Maharaja Agrasen, the visionary king who established the principles of
              equality, non-violence, and social harmony that continue to guide the Agrawal community today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="text-lg">
                <Link href="/biography">
                  Learn His Story <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-lg bg-transparent">
                <Link href="/community">Explore Community</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Core Principles Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">Timeless Principles</h2>
            <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
              The foundational values established by Maharaja Agrasen that continue to inspire millions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <Heart className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Ahimsa (Non-Violence)</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Promoting peace and compassion in all aspects of life, rejecting violence as a means to any end.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Social Equality</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Establishing a society where all individuals are treated with equal respect and dignity.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Unity & Brotherhood</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Building strong bonds within the community through mutual support and shared values.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Quick Stats Section */}
      <section className="py-16 px-4 bg-muted/50">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">18</div>
              <div className="text-sm text-muted-foreground">Gotras</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">5000+</div>
              <div className="text-sm text-muted-foreground">Years of Heritage</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">100M+</div>
              <div className="text-sm text-muted-foreground">Community Members</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">Global</div>
              <div className="text-sm text-muted-foreground">Presence</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Sections */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="group hover:shadow-lg transition-shadow">
              <CardHeader>
                <BookOpen className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Rich History</CardTitle>
                <CardDescription>
                  Explore the fascinating journey of Maharaja Agrasen and the evolution of Agrawal traditions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="ghost" className="group-hover:text-primary">
                  <Link href="/biography">
                    Read More <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-shadow">
              <CardHeader>
                <Users className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Community Leaders</CardTitle>
                <CardDescription>
                  Meet the dedicated leaders who continue to serve and guide the Agrawal community
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="ghost" className="group-hover:text-primary">
                  <Link href="/leaders">
                    View Leaders <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-shadow">
              <CardHeader>
                <Calendar className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Upcoming Events</CardTitle>
                <CardDescription>
                  Stay connected with community gatherings, festivals, and cultural celebrations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="ghost" className="group-hover:text-primary">
                  <Link href="/events">
                    View Events <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
