import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Crown, Scroll, Star, Heart, Users, Shield, Coins, Building } from "lucide-react"

export default function BiographyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-primary/10 via-background to-secondary/5">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <Crown className="h-16 w-16 text-primary mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold text-balance mb-6">
              The Life & Legacy of <span className="text-primary">Maharaja Agrasen</span>
            </h1>
            <p className="text-xl text-muted-foreground text-balance">
              A visionary king whose principles of equality, non-violence, and social harmony laid the foundation for
              one of India's most prosperous communities
            </p>
          </div>
        </div>
      </section>

      {/* Biography Content */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          {/* Early Life */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Star className="h-6 w-6 text-primary" />
                <CardTitle className="text-2xl">Early Life & Origins</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Maharaja Agrasen, believed to have lived during the last stages of Dvapara Yuga and the beginning of
                Kali Yuga (approximately 5000 years ago), was born into the Suryavanshi dynasty. According to ancient
                texts and oral traditions, he was a contemporary of Lord Krishna and is mentioned in various Puranas
                including the Mahabharata.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Born as a Kshatriya prince, Agrasen showed exceptional wisdom and compassion from an early age. His name
                "Agrasen" is derived from "Agra" (first) and "Sen" (army), signifying his position as the foremost
                leader of his people.
              </p>
            </CardContent>
          </Card>

          {/* Kingdom and Governance */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Building className="h-6 w-6 text-primary" />
                <CardTitle className="text-2xl">The Kingdom of Agroha</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Maharaja Agrasen established the city of Agroha (present-day Hisar district, Haryana) as his capital.
                This city became a model of progressive governance and social harmony, attracting people from various
                backgrounds who sought refuge from the rigid caste system prevalent elsewhere.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Under his rule, Agroha flourished as a center of trade and commerce. The king implemented revolutionary
                policies that promoted equality among all citizens, regardless of their birth or social status. His
                governance model was based on the principles of dharma (righteousness) and ahimsa (non-violence).
              </p>
            </CardContent>
          </Card>

          {/* Revolutionary Principles */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Heart className="h-6 w-6 text-primary" />
                <CardTitle className="text-2xl">Revolutionary Social Reforms</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-primary" />
                    <h4 className="font-semibold">Abolition of Caste System</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Maharaja Agrasen rejected the rigid caste hierarchy and welcomed people from all backgrounds into
                    his kingdom, creating a society based on merit and character.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Coins className="h-5 w-5 text-primary" />
                    <h4 className="font-semibold">Economic Equality</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    He established a unique system where every new citizen received a brick and a gold coin from each
                    existing family, ensuring no one started life in poverty.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Heart className="h-5 w-5 text-primary" />
                    <h4 className="font-semibold">Non-Violence (Ahimsa)</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Despite being a Kshatriya, he renounced violence and promoted peaceful coexistence, making Agroha a
                    sanctuary of peace.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-primary" />
                    <h4 className="font-semibold">Women's Rights</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    He ensured equal rights for women and promoted their participation in social and economic
                    activities, which was revolutionary for that era.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* The 18 Gotras */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Scroll className="h-6 w-6 text-primary" />
                <CardTitle className="text-2xl">The 18 Gotras</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Maharaja Agrasen organized his followers into 18 gotras (lineages), each representing different groups
                of people who joined his kingdom. These gotras became the foundation of the Agrawal community structure
                that continues to this day.
              </p>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-6">
                {[
                  "Garg",
                  "Goyal",
                  "Bansal",
                  "Singhal",
                  "Tingal",
                  "Airan",
                  "Tayal",
                  "Bhandal",
                  "Bindal",
                  "Mittal",
                  "Kansal",
                  "Madhukar",
                  "Vijayvargia",
                  "Nagar",
                  "Kuchhal",
                  "Mangal",
                  "Nagal",
                  "Jindal",
                ].map((gotra) => (
                  <Badge key={gotra} variant="secondary" className="justify-center py-2">
                    {gotra}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Legacy */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Crown className="h-6 w-6 text-primary" />
                <CardTitle className="text-2xl">Enduring Legacy</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Maharaja Agrasen's influence extends far beyond his lifetime. His principles of equality, non-violence,
                and social harmony became the cornerstone of Agrawal community values. Today, the Agrawal community is
                known for its business acumen, philanthropy, and commitment to social welfare.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                His teachings emphasize that true nobility comes not from birth but from one's actions and character.
                This philosophy has inspired generations of Agrawals to excel in various fields while maintaining their
                commitment to dharma and service to society.
              </p>

              <Separator className="my-6" />

              <div className="bg-primary/5 p-6 rounded-lg">
                <blockquote className="text-lg italic text-center text-primary font-medium">
                  "अहिंसा परमो धर्म, सर्वे भवन्तु सुखिनः"
                </blockquote>
                <p className="text-center text-sm text-muted-foreground mt-2">
                  "Non-violence is the highest virtue, may all beings be happy"
                </p>
                <p className="text-center text-xs text-muted-foreground mt-1">- Philosophy of Maharaja Agrasen</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  )
}
