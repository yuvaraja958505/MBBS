import { createFileRoute } from "@tanstack/react-router";
import { 
  Users, 
  GraduationCap, 
  MessageSquare, 
  TrendingUp,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/admin/dashboard")({
  component: DashboardPage,
});

function DashboardPage() {
  const [inquiries, setInquiries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("admin/inquiry_handler.php");
        const result = await response.json();
        if (result.success) {
          setInquiries(result.data);
        }
      } catch (error) {
        console.error("Failed to fetch dashboard data", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const stats = [
    { title: "Total Inquiries", value: inquiries.length.toString(), icon: MessageSquare, color: "text-blue-500", bg: "bg-blue-50", trend: "+12%" },
    { title: "Active Universities", value: "48", icon: GraduationCap, color: "text-gold", bg: "bg-gold/10", trend: "+2" },
    { title: "Contacted Leads", value: inquiries.filter(i => i.status === 'contacted').length.toString(), icon: Users, color: "text-green-500", bg: "bg-green-50", trend: "+18%" },
    { title: "Pending", value: inquiries.filter(i => i.status === 'pending').length.toString(), icon: Clock, color: "text-purple-500", bg: "bg-purple-50", trend: "New" },
  ];

  const recentInquiries = inquiries.slice(0, 5).map(inq => ({
    name: inq.name,
    university: inq.course,
    date: new Date(inq.created_at).toLocaleDateString(),
    status: inq.status.charAt(0).toUpperCase() + inq.status.slice(1)
  }));

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-primary tracking-tight">Dashboard Overview</h1>
          <p className="text-muted-foreground mt-1 text-sm font-medium">Welcome back, Admin! Here's what's happening today.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="rounded-xl border-gold/20 hover:bg-gold/5 font-semibold">Download Report</Button>
          <Button className="rounded-xl bg-primary hover:bg-primary/90 text-white shadow-elegant font-semibold">Add New University</Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <Card key={i} className="border-none shadow-sm hover:shadow-elegant transition-all duration-300 rounded-2xl group overflow-hidden">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className={`${stat.bg} ${stat.color} p-3 rounded-xl transition-transform group-hover:scale-110 duration-300`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <div className="flex items-center gap-1 text-xs font-bold text-green-500 bg-green-50 px-2 py-1 rounded-full">
                  <ArrowUpRight className="w-3 h-3" />
                  {stat.trend}
                </div>
              </div>
              <div className="mt-4">
                <p className="text-sm font-semibold text-muted-foreground">{stat.title}</p>
                <h3 className="text-2xl font-bold text-primary mt-1">{stat.value}</h3>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Inquiries */}
        <Card className="lg:col-span-2 border-none shadow-sm rounded-2xl">
          <CardHeader className="px-6 py-4 border-b border-gray-50 flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-bold text-primary">Recent Inquiries</CardTitle>
            <Link to="/admin/inquiries">
              <Button variant="link" className="text-gold font-bold hover:no-underline">View All</Button>
            </Link>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50 text-[10px] uppercase tracking-widest text-muted-foreground font-bold">
                    <th className="px-6 py-4">Student Name</th>
                    <th className="px-6 py-4">University Interest</th>
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {recentInquiries.map((row, i) => (
                    <tr key={i} className="hover:bg-gray-50/50 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center text-[10px] font-bold text-primary border border-gold/10">
                            {row.name.charAt(0)}
                          </div>
                          <span className="text-sm font-bold text-primary group-hover:text-gold transition-colors">{row.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground font-medium">{row.university}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground flex items-center gap-1.5">
                        <Clock className="w-3 h-3" />
                        {row.date}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className={`
                          text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-tighter
                          ${row.status === "New" ? "bg-blue-50 text-blue-600" : 
                            row.status === "Contacted" ? "bg-green-50 text-green-600" : 
                            "bg-orange-50 text-orange-600"}
                        `}>
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* System Status */}
        <Card className="border-none shadow-sm rounded-2xl bg-primary text-white">
          <CardHeader>
            <CardTitle className="text-lg font-bold">System Health</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-400" />
                <span className="text-sm font-medium">Database Connection</span>
              </div>
              <span className="text-xs font-bold text-green-400 uppercase">Online</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-400" />
                <span className="text-sm font-medium">API Integration</span>
              </div>
              <span className="text-xs font-bold text-green-400 uppercase">Optimal</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-gold" />
                <span className="text-sm font-medium">Pending Updates</span>
              </div>
              <span className="text-xs font-bold text-gold uppercase">2 Tasks</span>
            </div>
            
            <div className="pt-6 border-t border-white/10">
              <p className="text-xs text-white/50 mb-2 font-medium">Storage Usage</p>
              <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                <div className="bg-gold h-full w-[65%]" />
              </div>
              <div className="flex justify-between mt-2">
                <span className="text-[10px] text-white/70">650GB / 1TB</span>
                <span className="text-[10px] font-bold text-gold">65%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
