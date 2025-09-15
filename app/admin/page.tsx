import { AdminNavigation } from "@/components/admin/admin-navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Users,
  Calendar,
  ImageIcon,
  FileText,
  Settings,
  BarChart3,
  Crown,
  TrendingUp,
  Eye,
  MessageSquare,
  Plus,
  Edit,
  Trash2,
} from "lucide-react"

const dashboardStats = [
  {
    title: "Total Members",
    value: "125,847",
    change: "+2.5%",
    trend: "up",
    icon: Users,
  },
  {
    title: "Active Events",
    value: "12",
    change: "+3",
    trend: "up",
    icon: Calendar,
  },
  {
    title: "Gallery Items",
    value: "2,847",
    change: "+45",
    trend: "up",
    icon: ImageIcon,
  },
  {
    title: "Page Views",
    value: "89,432",
    change: "+12.3%",
    trend: "up",
    icon: Eye,
  },
]

const recentActivities = [
  {
    action: "New event created",
    details: "Maharaja Agrasen Jayanti 2024",
    time: "2 hours ago",
    user: "Admin",
  },
  {
    action: "Leader profile updated",
    details: "Shri Rajesh Agrawal",
    time: "4 hours ago",
    user: "Secretary",
  },
  {
    action: "Gallery photos uploaded",
    details: "Cultural Festival 2023 - 25 photos",
    time: "6 hours ago",
    user: "Media Team",
  },
  {
    action: "News article published",
    details: "Community Service Initiative",
    time: "1 day ago",
    user: "Editor",
  },
]

const pendingApprovals = [
  {
    type: "Event",
    title: "Youth Sports Tournament",
    submittedBy: "Youth Committee",
    date: "2024-01-15",
  },
  {
    type: "Gallery",
    title: "Business Summit Photos",
    submittedBy: "Media Team",
    date: "2024-01-14",
  },
  {
    type: "News",
    title: "Scholarship Program Update",
    submittedBy: "Education Committee",
    date: "2024-01-13",
  },
]

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-background">
      <AdminNavigation />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <Crown className="h-8 w-8 text-primary" />
              Admin Dashboard
            </h1>
            <p className="text-muted-foreground mt-2">Manage your community website and content</p>
          </div>
          <div className="flex gap-3">
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Quick Add
            </Button>
            <Button variant="outline">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {dashboardStats.map((stat, index) => (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <stat.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="flex items-center text-xs text-muted-foreground">
                  <TrendingUp className="h-3 w-3 mr-1 text-green-500" />
                  {stat.change} from last month
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button variant="outline" className="h-20 flex-col bg-transparent">
                    <Calendar className="h-6 w-6 mb-2" />
                    Add Event
                  </Button>
                  <Button variant="outline" className="h-20 flex-col bg-transparent">
                    <Users className="h-6 w-6 mb-2" />
                    Add Leader
                  </Button>
                  <Button variant="outline" className="h-20 flex-col bg-transparent">
                    <ImageIcon className="h-6 w-6 mb-2" />
                    Upload Media
                  </Button>
                  <Button variant="outline" className="h-20 flex-col bg-transparent">
                    <FileText className="h-6 w-6 mb-2" />
                    Create Post
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Content Management */}
            <Card>
              <CardHeader>
                <CardTitle>Content Management</CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="events" className="w-full">
                  <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="events">Events</TabsTrigger>
                    <TabsTrigger value="leaders">Leaders</TabsTrigger>
                    <TabsTrigger value="gallery">Gallery</TabsTrigger>
                    <TabsTrigger value="news">News</TabsTrigger>
                  </TabsList>

                  <TabsContent value="events" className="space-y-4">
                    <div className="flex justify-between items-center">
                      <h3 className="text-lg font-semibold">Recent Events</h3>
                      <Button size="sm">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Event
                      </Button>
                    </div>
                    <div className="space-y-3">
                      {[
                        "Maharaja Agrasen Jayanti 2024",
                        "Business Summit 2024",
                        "Youth Cultural Festival",
                        "Educational Awards Ceremony",
                      ].map((event, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                          <div>
                            <p className="font-medium">{event}</p>
                            <p className="text-sm text-muted-foreground">Scheduled for next month</p>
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
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="leaders" className="space-y-4">
                    <div className="flex justify-between items-center">
                      <h3 className="text-lg font-semibold">Community Leaders</h3>
                      <Button size="sm">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Leader
                      </Button>
                    </div>
                    <div className="space-y-3">
                      {[
                        { name: "Shri Rajesh Agrawal", position: "National President" },
                        { name: "Smt. Priya Bansal", position: "Vice President" },
                        { name: "Shri Amit Goyal", position: "General Secretary" },
                        { name: "Dr. Suresh Singhal", position: "Education Head" },
                      ].map((leader, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                          <div>
                            <p className="font-medium">{leader.name}</p>
                            <p className="text-sm text-muted-foreground">{leader.position}</p>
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
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="gallery" className="space-y-4">
                    <div className="flex justify-between items-center">
                      <h3 className="text-lg font-semibold">Gallery Management</h3>
                      <Button size="sm">
                        <Plus className="h-4 w-4 mr-2" />
                        Upload Media
                      </Button>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        "Festival Photos (45 items)",
                        "Business Summit (32 items)",
                        "Cultural Events (67 items)",
                        "Community Service (89 items)",
                      ].map((album, index) => (
                        <div key={index} className="p-4 bg-muted/50 rounded-lg">
                          <div className="w-full h-24 bg-primary/10 rounded mb-3 flex items-center justify-center">
                            <ImageIcon className="h-8 w-8 text-primary" />
                          </div>
                          <p className="font-medium text-sm">{album}</p>
                          <div className="flex gap-2 mt-2">
                            <Button size="sm" variant="ghost" className="text-xs">
                              Edit
                            </Button>
                            <Button size="sm" variant="ghost" className="text-xs">
                              Delete
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="news" className="space-y-4">
                    <div className="flex justify-between items-center">
                      <h3 className="text-lg font-semibold">News & Articles</h3>
                      <Button size="sm">
                        <Plus className="h-4 w-4 mr-2" />
                        Create Article
                      </Button>
                    </div>
                    <div className="space-y-3">
                      {[
                        { title: "Community Service Initiative Launch", status: "Published" },
                        { title: "New Scholarship Program Announced", status: "Draft" },
                        { title: "Cultural Heritage Preservation Project", status: "Review" },
                        { title: "Youth Leadership Development Program", status: "Published" },
                      ].map((article, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                          <div>
                            <p className="font-medium">{article.title}</p>
                            <Badge variant={article.status === "Published" ? "default" : "secondary"} className="mt-1">
                              {article.status}
                            </Badge>
                          </div>
                          <div className="flex gap-2">
                            <Button size="sm" variant="ghost">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="ghost">
                              <Eye className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            {/* Pending Approvals */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5" />
                  Pending Approvals
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {pendingApprovals.map((item, index) => (
                  <div key={index} className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="outline">{item.type}</Badge>
                      <span className="text-xs text-muted-foreground">{item.date}</span>
                    </div>
                    <p className="font-medium text-sm">{item.title}</p>
                    <p className="text-xs text-muted-foreground mb-3">By {item.submittedBy}</p>
                    <div className="flex gap-2">
                      <Button size="sm" className="text-xs">
                        Approve
                      </Button>
                      <Button size="sm" variant="outline" className="text-xs bg-transparent">
                        Review
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{activity.action}</p>
                      <p className="text-xs text-muted-foreground">{activity.details}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-muted-foreground">{activity.time}</span>
                        <span className="text-xs text-muted-foreground">•</span>
                        <span className="text-xs text-muted-foreground">{activity.user}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* System Status */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  System Status
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Website Status</span>
                  <Badge className="bg-green-100 text-green-800">Online</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Database</span>
                  <Badge className="bg-green-100 text-green-800">Healthy</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Backup Status</span>
                  <Badge className="bg-green-100 text-green-800">Updated</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Security</span>
                  <Badge className="bg-green-100 text-green-800">Secure</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
