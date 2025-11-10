import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Briefcase, MapPin, Clock, Users } from "lucide-react";

const Jobs = () => {
  const jobs = [
    {
      id: 1,
      title: "Senior Software Engineer",
      department: "Engineering",
      location: "Remote",
      type: "Full-time",
      applicants: 45,
      posted: "2 days ago",
      status: "Active",
    },
    {
      id: 2,
      title: "Product Manager",
      department: "Product",
      location: "New York, NY",
      type: "Full-time",
      applicants: 32,
      posted: "1 week ago",
      status: "Active",
    },
    {
      id: 3,
      title: "DevOps Engineer",
      department: "Engineering",
      location: "Remote",
      type: "Full-time",
      applicants: 28,
      posted: "3 days ago",
      status: "Active",
    },
    {
      id: 4,
      title: "UX Designer",
      department: "Design",
      location: "San Francisco, CA",
      type: "Contract",
      applicants: 19,
      posted: "5 days ago",
      status: "Active",
    },
    {
      id: 5,
      title: "Data Scientist",
      department: "Data",
      location: "Remote",
      type: "Full-time",
      applicants: 51,
      posted: "1 week ago",
      status: "Active",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              Open Positions
            </h1>
            <p className="text-muted-foreground mt-1">
              Manage and track all job openings
            </p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Create Job
          </Button>
        </div>

        <div className="grid gap-4">
          {jobs.map((job) => (
            <Card
              key={job.id}
              className="p-6 shadow-medium hover:shadow-strong transition-shadow"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex gap-4">
                  <div className="h-12 w-12 rounded-xl bg-gradient-primary flex items-center justify-center flex-shrink-0">
                    <Briefcase className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-foreground mb-1">
                      {job.title}
                    </h3>
                    <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {job.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {job.posted}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        {job.applicants} applicants
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="outline">{job.type}</Badge>
                  <Badge className="bg-success/10 text-success hover:bg-success/20">
                    {job.status}
                  </Badge>
                  <Button variant="outline">View Details</Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Jobs;
