import { AdminNavigation } from "@/components/admin/admin-navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Plus, Edit, Trash2, Phone, Mail, MapPin, Calendar } from "lucide-react"

const leaders = [
  {
    id: 1,
    name: "Shri Rajesh Agrawal",
    position: "National President",
    gotra: "Garg",
    location: "New Delhi",
    phone: "+91 98765 43210",
    email: "president@agrawalsamaj.org",
    tenure: "2022-2025",
    status: "Active",
  },
  {
    id: 2,
    name: "Smt. Priya Bansal",
    position: "Vice President (Women's Wing)",
    gotra: "Bansal",
    location: "Mumbai",
    phone: "+91 98765 43211",
    email: "women@agrawalsamaj.org",
    tenure: "2023-2026",
    status: "Active",
  },
  {
    id: 3,
    name: "Shri Amit Goyal",
    position: "General Secretary",
    gotra: "Goyal",
    location: "Jaipur",
    phone: "+91 98765 43212",
    email: "secretary@agrawalsamaj.org",
    tenure: "2022-2025",
    status: "Active",
  },
]

export default function AdminLeadersPage() {
  return (
    <div className="min-h-screen bg-background">
      <AdminNavigation />

      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Leader Management</h1>
            <p className="text-muted-foreground mt-2">Manage community leaders and office bearers</p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Leader
          </Button>
        </div>

        <Tabs defaultValue="list" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="list">Leaders List</TabsTrigger>
            <TabsTrigger value="add">Add Leader</TabsTrigger>
          </TabsList>

          <TabsContent value="list" className="space-y-6">
            {/* Filters */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1">
                    <Input placeholder="Search leaders..." className="w-full" />
                  </div>
                  <Select>
                    <SelectTrigger className="w-full md:w-48">
                      <SelectValue placeholder="Position" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Positions</SelectItem>
                      <SelectItem value="president">President</SelectItem>
                      <SelectItem value="vice-president">Vice President</SelectItem>
                      <SelectItem value="secretary">Secretary</SelectItem>
                      <SelectItem value="treasurer">Treasurer</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select>
                    <SelectTrigger className="w-full md:w-48">
                      <SelectValue placeholder="Gotra" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Gotras</SelectItem>
                      <SelectItem value="garg">Garg</SelectItem>
                      <SelectItem value="goyal">Goyal</SelectItem>
                      <SelectItem value="bansal">Bansal</SelectItem>
                      <SelectItem value="singhal">Singhal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Leaders List */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {leaders.map((leader) => (
                <Card key={leader.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-4">
                        <Avatar className="h-16 w-16">
                          <AvatarImage src={`/abstract-geometric-shapes.png?height=64&width=64&query=${leader.name}`} />
                          <AvatarFallback className="text-lg bg-primary/10 text-primary">
                            {leader.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <CardTitle className="text-lg">{leader.name}</CardTitle>
                          <p className="text-sm text-muted-foreground">{leader.position}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="secondary">{leader.gotra} Gotra</Badge>
                            <Badge variant={leader.status === "Active" ? "default" : "secondary"}>
                              {leader.status}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="ghost">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="ghost">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid grid-cols-1 gap-2 text-sm">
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
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="add" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Add New Leader</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" placeholder="Enter full name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="position">Position</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select position" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="president">President</SelectItem>
                        <SelectItem value="vice-president">Vice President</SelectItem>
                        <SelectItem value="secretary">General Secretary</SelectItem>
                        <SelectItem value="treasurer">Treasurer</SelectItem>
                        <SelectItem value="committee-head">Committee Head</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="gotra">Gotra</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select gotra" />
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
                    <Label htmlFor="location">Location</Label>
                    <Input id="location" placeholder="City, State" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" placeholder="+91 98765 43210" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" placeholder="leader@agrawalsamaj.org" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="tenure-start">Tenure Start</Label>
                    <Input id="tenure-start" type="date" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="tenure-end">Tenure End</Label>
                    <Input id="tenure-end" type="date" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bio">Biography</Label>
                  <Textarea id="bio" placeholder="Brief biography and achievements..." rows={4} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="achievements">Key Achievements</Label>
                  <Textarea id="achievements" placeholder="List key achievements (one per line)..." rows={3} />
                </div>

                <div className="flex gap-4">
                  <Button>Add Leader</Button>
                  <Button variant="outline">Save as Draft</Button>
                  <Button variant="ghost">Cancel</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
