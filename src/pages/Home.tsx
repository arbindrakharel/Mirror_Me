import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Brain, Camera, Repeat, Users } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-calm">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                  Understand Emotions.{" "}
                  <span className="text-primary">Express Better.</span>
                </h1>
                <p className="text-xl text-muted-foreground max-w-2xl">
                  MirrorMe uses advanced computer vision to help individuals with autism
                  recognize, understand, and practice facial expressions in a safe,
                  supportive environment.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="text-lg px-8 py-6">
                  <Link to="/demo">
                    Start Demo <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="text-lg px-8 py-6">
                  <Link to="/about">Learn More</Link>
                </Button>
              </div>
            </div>

            <div className="lg:order-last">
              <img
                src={heroImage}
                alt="People expressing emotions in a supportive environment"
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Preview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              How MirrorMe Helps
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our AI-powered platform provides personalized support for understanding
              and practicing emotional expressions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-8 text-center hover:shadow-lg transition-shadow">
              <div className="mb-6">
                <div className="w-16 h-16 bg-primary-lighter rounded-2xl flex items-center justify-center mx-auto">
                  <Camera className="h-8 w-8 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-4">Real-time Detection</h3>
              <p className="text-muted-foreground">
                Advanced AI analyzes facial expressions in real-time, providing
                instant feedback and recognition.
              </p>
            </Card>

            <Card className="p-8 text-center hover:shadow-lg transition-shadow">
              <div className="mb-6">
                <div className="w-16 h-16 bg-secondary rounded-2xl flex items-center justify-center mx-auto">
                  <Repeat className="h-8 w-8 text-secondary-foreground" />
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-4">Mirror Interface</h3>
              <p className="text-muted-foreground">
                Practice expressions with our interactive mirror that guides
                you through different emotions step by step.
              </p>
            </Card>

            <Card className="p-8 text-center hover:shadow-lg transition-shadow">
              <div className="mb-6">
                <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center mx-auto">
                  <Users className="h-8 w-8 text-accent-foreground" />
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-4">Practice Mode</h3>
              <p className="text-muted-foreground">
                Structured learning sessions help build confidence in
                recognizing and expressing emotions.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <div className="w-20 h-20 bg-primary-lighter rounded-full flex items-center justify-center mx-auto mb-6">
              <Brain className="h-10 w-10 text-primary" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Experience how MirrorMe can support emotional learning and expression
              in a comfortable, accessible way.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="text-lg px-8 py-6">
              <Link to="/demo">
                Try the Demo <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-lg px-8 py-6">
              <Link to="/contact">Get in Touch</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;