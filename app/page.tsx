import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { Mail, Calendar, CheckSquare, Zap, Clock, BarChart } from "lucide-react";
import Link from "next/link";
import { InteractiveCarousel } from "@/components/ui/interactive-carousel";
import { AnimatedFeatureList } from "@/components/ui/animated-feature-list";
import { UpgradeButton } from "@/components/ui/upgrade-button";

export default async function Home() {
  let isSignedIn = false;
  try {
    const { userId } = await auth();
    isSignedIn = !!userId;
  } catch {
    // Clerk not configured or unavailable — show public landing page
  }
  return (
    <div className="landing-wrapper">
      <header className="landing-header">
        <div className="landing-header-inner">
          <Link href="/">
            <span className="logo-text">ExecOS</span>
          </Link>
          {isSignedIn ? (
            <div className="nav-actions">
              <Link href="/dashboard">
                <Button variant="outline" size="sm">Dashboard</Button>
              </Link>
              <UserButton />
            </div>
          ) : (
            <div className="nav-actions">
              <SignInButton mode="modal">
                <Button variant="outline" size="sm">Sign In</Button>
              </SignInButton>
              <SignUpButton mode="modal">
                <Button size="sm">Sign Up</Button>
              </SignUpButton>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="section-heading">
        <div className="text-center">
          <p>
            <span className="hero-subtitle">
              🚀 Introducing ExecOS AI
            </span>
          </p>
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6">
            Your Autonomous <br />
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Executive Assistant
            </span>
          </h1>

          <p className="hero-description">
            Powered by Claude AI, ExecOS autonomously manages your emails,
            drafts replies, extracts tasks, and schedules meetings—freeing you
            to focus on what matters most.
          </p>
          <div className="hero-buttons">
            <Link href="/auth/sign-up">
              <Button size="lg" className="gap-2">
                <Zap className="w-4 h-4" /> Start Free Trial
              </Button>
            </Link>
            <Button size="lg" variant="outline">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-heading bg-gradient-to-b from-transparent to-card/30">
        <h2>Powerful Features</h2>
        <div className="features-grid">
          {[
            {
              key: "email-management",
              icon: Mail,
              title: "Autonomous Email Management",
              description:
                "AI processes your emails every 15 minutes, categorizes them, drafts replies, and keeps your inbox under control.",
            },
            {
              key: "task-extraction",
              icon: CheckSquare,
              title: "Smart Task Extraction",
              description:
                "Automatically detects action items and deadlines in emails, creating tasks so you never miss an important request.",
            },
            {
              key: "calendar-intelligence",
              icon: Calendar,
              title: "Calendar Intelligence",
              description:
                "Suggests optimal meeting times, detects conflicts, and automatically schedules events from email mentions.",
            },
            {
              key: "real-time-monitoring",
              icon: BarChart,
              title: "Real-Time Monitoring",
              description:
                "Track every agent action in real-time. See what was processed, what tasks were created, and how long it took.",
            },
            {
              key: "fast-processing",
              icon: Clock,
              title: "Fast Processing",
              description:
                "Processes emails in seconds with advanced AI analysis. Get summaries, drafts, and actions in real-time.",
            },
            {
              key: "secure-oauth",
              icon: Zap,
              title: "Enterprise Security",
              description:
                "Encrypted token storage, secure OAuth 2.0 authentication, and automatic token refresh for complete protection.",
            },
          ].map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.key} className="group">
                <div className="mb-4 p-3 bg-primary/10 w-fit rounded-lg group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Animated Feature List */}
        <div className="mt-16 pt-8 border-t border-border">
          <AnimatedFeatureList
            title="Why Choose ExecOS?"
            items={[
              {
                title: "Save 5+ Hours Per Week",
                description:
                  "Stop manually processing emails. Let AI handle categorization, analysis, and response drafting automatically.",
              },
              {
                title: "Never Miss Important Emails",
                description:
                  "Smart AI prioritization ensures urgent emails are flagged and action items are never overlooked.",
              },
              {
                title: "Seamless Integration",
                description:
                  "Works with your existing email and calendar. No new tools to learn or workflows to change.",
              },
              {
                title: "Enterprise-Grade Security",
                description:
                  "Bank-level encryption, secure OAuth authentication, and automatic token management.",
              },
            ]}
          />
        </div>
      </section>

      {/* How It Works */}
      <section className="section-heading">
        <h2>How It Works</h2>
        <div className="mt-8">
          <InteractiveCarousel
            slides={[
              {
                id: "connect",
                title: "Connect Your Accounts",
                description:
                  "Link your Gmail and Google Calendar with secure OAuth 2.0 authentication. Your tokens are encrypted and stored safely.",
                icon: "🔗",
              },
              {
                id: "analyze",
                title: "AI Analyzes Your Emails",
                description:
                  "Claude AI processes your unread emails every 15 minutes, extracting key information, priorities, and action items.",
                icon: "🧠",
              },
              {
                id: "create",
                title: "Automatic Actions",
                description:
                  "Tasks are created, email drafts are generated, and calendar events are automatically scheduled based on email content.",
                icon: "⚡",
              },
              {
                id: "monitor",
                title: "Monitor & Control",
                description:
                  "View all agent actions in real-time on your dashboard. See what was processed, tasks created, and performance metrics.",
                icon: "📊",
              },
            ]}
            autoPlay
            autoPlayInterval={6000}
          />
        </div>
      </section>

      {/* Pricing Section */}
      <section className="section-heading bg-gradient-to-b from-transparent to-card/30">
        <h2>Simple, Transparent Pricing</h2>
        <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto mt-8">
          {/* Free Plan */}
          <Card className="p-8 flex flex-col">
            <CardHeader className="pb-6">
              <CardTitle className="text-2xl">Free Plan</CardTitle>
              <CardDescription className="text-base">
                Perfect for getting started. Run agents manually.
              </CardDescription>
            </CardHeader>
            <div className="flex-1">
              <p className="text-4xl font-bold mb-2">$0</p>
              <p className="text-muted-foreground mb-6">/month</p>
              <ul className="space-y-3 mb-8">
                {[
                  "Manual agent runs",
                  "Email analysis with AI",
                  "Task creation",
                  "Calendar integration",
                  "Basic monitoring",
                ].map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <CheckSquare className="w-4 h-4 text-primary" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link href="/auth/sign-up">
              <Button variant="outline" size="lg" className="w-full">
                Get Started
              </Button>
            </Link>
          </Card>

          {/* Pro Plan */}
          <Card className="p-8 flex flex-col border-primary border-2 relative">
            <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-bold">
              POPULAR
            </div>
            <CardHeader className="pb-6">
              <CardTitle className="text-2xl">Pro Plan</CardTitle>
              <CardDescription className="text-base">
                Full automation with autonomous agent runs.
              </CardDescription>
            </CardHeader>
            <div className="flex-1">
              <p className="text-4xl font-bold mb-2">$9.99</p>
              <p className="text-muted-foreground mb-6">/month</p>
              <ul className="space-y-3 mb-8">
                {[
                  "Everything in Free",
                  "Autonomous runs (every 15 min)",
                  "Smart reply drafting",
                  "Automatic calendar events",
                  "Advanced monitoring dashboard",
                  "Priority support",
                ].map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <CheckSquare className="w-4 h-4 text-primary" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <UpgradeButton size="lg" className="w-full">
                Start Free Trial
              </UpgradeButton>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-heading">
        <div className="bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30 rounded-lg p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Take Control of Your Inbox?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-lg mx-auto">
            Join thousands of professionals using ExecOS AI to automate their
            executive tasks and reclaim their time.
          </p>
          <UpgradeButton size="lg" className="gap-2">
              <Zap className="w-4 h-4" /> Start Your Free Trial
            </UpgradeButton>
        </div>
      </section>
    </div>
  );
}