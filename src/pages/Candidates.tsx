import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import { Search, Upload, Star, Mail, Phone } from "lucide-react";

const Candidates = () => {
  const candidates = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Senior Software Engineer",
      email: "sarah.j@email.com",
      phone: "+1 (555) 123-4567",
      score: 92,
      status: "Interview Scheduled",
      skills: ["React", "TypeScript", "Node.js"],
      avatar: "SJ",
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Product Manager",
      email: "michael.c@email.com",
      phone: "+1 (555) 234-5678",
      score: 88,
      status: "Under Review",
      skills: ["Product Strategy", "Agile", "Data Analysis"],
      avatar: "MC",
    },
    {
      id: 3,
      name: "Emily Davis",
      role: "UX Designer",
      email: "emily.d@email.com",
      phone: "+1 (555) 345-6789",
      score: 95,
      status: "Offer Sent",
      skills: ["Figma", "UI/UX", "Prototyping"],
      avatar: "ED",
    },
    {
      id: 4,
      name: "James Wilson",
      role: "DevOps Engineer",
      email: "james.w@email.com",
      phone: "+1 (555) 456-7890",
      score: 85,
      status: "New Application",
      skills: ["AWS", "Docker", "Kubernetes"],
      avatar: "JW",
    },
    {
      id: 5,
      name: "Lisa Martinez",
      role: "Data Scientist",
      email: "lisa.m@email.com",
      phone: "+1 (555) 567-8901",
      score: 90,
      status: "Technical Round",
      skills: ["Python", "ML", "Statistics"],
      avatar: "LM",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Offer Sent":
        return "bg-success/10 text-success";
      case "Interview Scheduled":
      case "Technical Round":
        return "bg-primary/10 text-primary";
      case "Under Review":
        return "bg-warning/10 text-warning";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Candidates</h1>
            <p className="text-muted-foreground mt-1">
              Review and manage candidate applications
            </p>
          </div>
          <Button className="gap-2">
            <Upload className="h-4 w-4" />
            Upload CV
          </Button>
        </div>

        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search candidates by name, role, or skills..."
              className="pl-10"
            />
          </div>
        </div>

        <div className="grid gap-4">
          {candidates.map((candidate) => (
            <Card
              key={candidate.id}
              className="p-6 shadow-medium hover:shadow-strong transition-shadow"
            >
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex gap-4 flex-1">
                  <div className="h-16 w-16 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground font-semibold text-xl flex-shrink-0">
                    {candidate.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <h3 className="text-xl font-semibold text-foreground">
                          {candidate.name}
                        </h3>
                        <p className="text-muted-foreground">
                          {candidate.role}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 text-warning">
                        <Star className="h-5 w-5 fill-current" />
                        <span className="font-semibold">
                          {candidate.score}%
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-3">
                      {candidate.skills.map((skill) => (
                        <Badge
                          key={skill}
                          variant="outline"
                          className="text-xs"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Mail className="h-4 w-4" />
                        {candidate.email}
                      </span>
                      <span className="flex items-center gap-1">
                        <Phone className="h-4 w-4" />
                        {candidate.phone}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2 md:items-end justify-between">
                  <Badge className={getStatusColor(candidate.status)}>
                    {candidate.status}
                  </Badge>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      View Profile
                    </Button>
                    <Button size="sm">Schedule Interview</Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Candidates;
