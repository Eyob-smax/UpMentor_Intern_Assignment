import StatsCard from "../components/StatsCard";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Briefcase,
  TrendingUp,
  Users,
  Clock,
  Plus,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const stats = [
    {
      title: "Active Candidates",
      value: "1,247",
      icon: Users,
      trend: { value: "12% from last month", isPositive: true },
      variant: "default" as const,
    },
    {
      title: "Open Positions",
      value: "23",
      icon: Briefcase,
      trend: { value: "3 new this week", isPositive: true },
      variant: "success" as const,
    },
    {
      title: "Avg. Time to Hire",
      value: "12 days",
      icon: Clock,
      trend: { value: "30% faster", isPositive: true },
      variant: "warning" as const,
    },
    {
      title: "Success Rate",
      value: "87%",
      icon: TrendingUp,
      trend: { value: "5% increase", isPositive: true },
      variant: "success" as const,
    },
  ];

  const recentCandidates = [
    {
      name: "Sarah Johnson",
      role: "Senior Software Engineer",
      score: 92,
      status: "Interview Scheduled",
      avatar: "SJ",
    },
    {
      name: "Michael Chen",
      role: "Product Manager",
      score: 88,
      status: "Under Review",
      avatar: "MC",
    },
    {
      name: "Emily Davis",
      role: "UX Designer",
      score: 95,
      status: "Offer Sent",
      avatar: "ED",
    },
  ];

  const activeJobs = [
    { title: "Senior Software Engineer", applicants: 45, status: "Active" },
    { title: "Product Manager", applicants: 32, status: "Active" },
    { title: "DevOps Engineer", applicants: 28, status: "Active" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
            <p className="text-muted-foreground mt-1">
              Welcome back! Here's your recruitment overview.
            </p>
          </div>
          <div className="flex gap-2">
            <Link to="/jobs">
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                New Job
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => (
            <StatsCard key={stat.title} {...stat} />
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Recent Candidates */}
          <Card className="p-6 shadow-medium">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-foreground">
                Top Candidates
              </h2>
              <Link to="/candidates">
                <Button variant="ghost" size="sm" className="gap-1">
                  View All
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="space-y-4">
              {recentCandidates.map((candidate) => (
                <div
                  key={candidate.name}
                  className="flex items-center gap-4 p-4 rounded-xl bg-accent/50 hover:bg-accent transition-colors"
                >
                  <div className="h-12 w-12 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground font-semibold">
                    {candidate.avatar}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">
                      {candidate.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {candidate.role}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-success">
                      {candidate.score}%
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {candidate.status}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Active Jobs */}
          <Card className="p-6 shadow-medium">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-foreground">
                Active Positions
              </h2>
              <Link to="/jobs">
                <Button variant="ghost" size="sm" className="gap-1">
                  View All
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="space-y-4">
              {activeJobs.map((job) => (
                <div
                  key={job.title}
                  className="flex items-center justify-between p-4 rounded-xl bg-accent/50 hover:bg-accent transition-colors"
                >
                  <div>
                    <h3 className="font-semibold text-foreground">
                      {job.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {job.applicants} applicants
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-success/10 text-success text-sm font-medium">
                    {job.status}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
