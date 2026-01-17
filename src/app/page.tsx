import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/icons";
import { CheckCircle, ListChecks, GlassWater } from "lucide-react";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg">
            <Logo className="size-6 text-primary" />
            <span>MomentumFlow</span>
          </Link>
          <div className="ml-auto flex items-center gap-2">
            <Button variant="ghost" asChild>
              <Link href="/login">Log In</Link>
            </Button>
            <Button asChild>
              <Link href="/signup">Sign Up</Link>
            </Button>
          </div>
        </div>
      </header>
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-12 sm:py-20 lg:py-24">
          <div className="container text-center">
            <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
              Find Your Flow, Achieve Your Goals
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              MomentumFlow is your all-in-one productivity partner to build habits,
              manage tasks, and stay hydrated.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/signup">Get Started for Free</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-12 sm:py-20 lg:py-24 bg-secondary">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight">Everything you need to succeed</h2>
              <p className="mt-2 text-muted-foreground">
                Powerful features to help you build momentum.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              <div className="flex flex-col items-center text-center p-6 rounded-lg bg-card shadow-sm">
                <CheckCircle className="size-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-2">Habit Tracking</h3>
                <p className="text-muted-foreground">
                  Create, track, and analyze your habits. Build streaks and watch your progress soar.
                </p>
              </div>
              <div className="flex flex-col items-center text-center p-6 rounded-lg bg-card shadow-sm">
                <ListChecks className="size-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-2">To-Do Lists</h3>
                <p className="text-muted-foreground">
                  Organize your life with simple and effective to-do lists. Never miss a task again.
                </p>
              </div>
              <div className="flex flex-col items-center text-center p-6 rounded-lg bg-card shadow-sm">
                <GlassWater className="size-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-2">Water Intake</h3>
                <p className="text-muted-foreground">
                  Stay hydrated and healthy with our simple water tracker.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Visuals Section */}
        <section className="py-12 sm:py-20 lg:py-24">
            <div className="container">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tight">Visualize Your Progress</h2>
                    <p className="mt-2 text-muted-foreground">
                        A clean and beautiful interface to keep you motivated.
                    </p>
                </div>
                <div className="overflow-hidden rounded-lg border bg-card shadow-lg">
                    <Image
                        src="https://picsum.photos/seed/dashboard-ui/1200/800"
                        alt="MomentumFlow App Screenshot"
                        width={1200}
                        height={800}
                        className="w-full"
                        data-ai-hint="app dashboard"
                    />
                </div>
            </div>
        </section>

      </main>
      <footer className="py-6 md:px-8 md:py-0 bg-secondary">
        <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            Built with ❤️ by AI.
          </p>
        </div>
      </footer>
    </div>
  );
}
