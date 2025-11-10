import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Bot,
  Calendar,
  Database,
  FileText,
  TrendingUp,
  Zap,
} from "lucide-react";
import { Link } from "react-router-dom";

const Home = () => {
  const features = [
    {
      icon: Bot,
      title: "AI CV Parsing & Scoring",
      description:
        "Automated candidate evaluation with role-specific scoring algorithms",
    },
    {
      icon: Zap,
      title: "Automated Screening",
      description:
        "WhatsApp & web-based screening bot for seamless candidate interaction",
    },
    {
      icon: Calendar,
      title: "Smart Scheduling",
      description: "Built-in interview scheduling with automated reminders",
    },
    {
      icon: FileText,
      title: "Document Management",
      description: "Centralized document collection and verification system",
    },
    {
      icon: Database,
      title: "Internal Talent Cloud",
      description: "Build a reusable database of pre-screened candidates",
    },
    {
      icon: TrendingUp,
      title: "Analytics Dashboard",
      description:
        "Real-time insights into recruitment metrics and performance",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-success/5">
        <div className="container mx-auto px-4 py-24">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent border border-border">
              <Bot className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-accent-foreground">
                AI-Powered Recruitment
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
              Transform Your Hiring Process with{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Intelligent Automation
              </span>
            </h1>

            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              An AI-driven recruitment platform that automates sourcing,
              screening, and scheduling while building your internal talent
              cloud. Reduce costs, accelerate placements, and improve candidate
              experience.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link to="/dashboard">
                <Button size="lg" className="gap-2 shadow-medium">
                  Get Started
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link to="/candidates">
                <Button size="lg" variant="outline" className="gap-2">
                  View Demo
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Everything You Need to Scale Hiring
            </h2>
            <p className="text-lg text-muted-foreground">
              Complete recruitment solution with AI at its core
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="p-6 rounded-2xl bg-background border border-border shadow-soft hover:shadow-medium transition-all hover:-translate-y-1"
                >
                  <div className="h-12 w-12 rounded-xl bg-gradient-primary flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
              Why RecruitAI?
            </h2>

            <div className="space-y-6">
              <div className="flex gap-4 p-6 rounded-2xl bg-card border border-border shadow-soft">
                <div className="h-12 w-12 rounded-xl bg-success/10 flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="h-6 w-6 text-success" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    Reduce Costs by 60%
                  </h3>
                  <p className="text-muted-foreground">
                    Minimize dependency on external job portals and recruitment
                    tools
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-6 rounded-2xl bg-card border border-border shadow-soft">
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    3x Faster Placements
                  </h3>
                  <p className="text-muted-foreground">
                    Automated screening and scheduling accelerates time-to-hire
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-6 rounded-2xl bg-card border border-border shadow-soft">
                <div className="h-12 w-12 rounded-xl bg-warning/10 flex items-center justify-center flex-shrink-0">
                  <Database className="h-6 w-6 text-warning" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    Build Your Talent Cloud
                  </h3>
                  <p className="text-muted-foreground">
                    Create an internal database of qualified candidates for
                    future roles
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Ready to Transform Your Recruitment?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Join leading companies using AI to hire smarter, faster, and more
            efficiently
          </p>
          <Link to="/dashboard">
            <Button
              size="lg"
              variant="secondary"
              className="gap-2 shadow-strong"
            >
              Start Free Trial
              <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
