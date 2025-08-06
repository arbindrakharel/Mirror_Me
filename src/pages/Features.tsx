import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  Camera, 
  Repeat, 
  Users, 
  Brain, 
  Shield, 
  Settings,
  ArrowRight,
  CheckCircle
} from "lucide-react";

const Features = () => {
  const mainFeatures = [
    {
      icon: Camera,
      title: "Real-time Emotion Detection",
      description: "Advanced AI analyzes facial expressions instantly, identifying emotions with high accuracy while maintaining user privacy.",
      details: [
        "Recognizes 7 basic emotions",
        "Works in various lighting conditions",
        "No data sent to external servers",
        "Instant visual feedback"
      ]
    },
    {
      icon: Repeat,
      title: "Interactive Mirror Interface",
      description: "Practice expressions with our guided mirror that provides step-by-step coaching for different emotional states.",
      details: [
        "Visual emotion guides",
        "Progressive difficulty levels",
        "Real-time correction feedback",
        "Customizable practice sessions"
      ]
    },
    {
      icon: Users,
      title: "Structured Practice Mode",
      description: "Organized learning modules designed specifically for individuals with autism to build confidence gradually.",
      details: [
        "Autism-specific curriculum",
        "Self-paced learning",
        "Progress tracking",
        "Celebration of achievements"
      ]
    }
  ];

  const additionalFeatures = [
    {
      icon: Brain,
      title: "Adaptive Learning",
      description: "The system learns your preferences and adapts to provide personalized support."
    },
    {
      icon: Shield,
      title: "Privacy First",
      description: "All processing happens locally on your device. Your data stays private and secure."
    },
    {
      icon: Settings,
      title: "Accessibility Options",
      description: "Customizable interface with sensory-friendly options and accessibility features."
    }
  ];

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
            Platform Features
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover how MirrorMe's comprehensive features work together to 
            support emotional learning and expression in an accessible, 
            user-friendly environment.
          </p>
        </div>

        {/* Main Features */}
        <div className="space-y-16 mb-20">
          {mainFeatures.map((feature, index) => (
            <div key={feature.title} className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}>
              <div className="flex-1">
                <Card className="p-8 h-full">
                  <div className="mb-6">
                    <div className="w-16 h-16 bg-primary-lighter rounded-2xl flex items-center justify-center mb-4">
                      <feature.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
                      {feature.title}
                    </h2>
                    <p className="text-lg text-muted-foreground mb-6">
                      {feature.description}
                    </p>
                  </div>

                  <div className="space-y-3">
                    {feature.details.map((detail) => (
                      <div key={detail} className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-success flex-shrink-0" />
                        <span className="text-foreground">{detail}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>

              <div className="flex-1">
                <div className="bg-gradient-calm rounded-2xl p-8 h-64 flex items-center justify-center">
                  <div className="text-center">
                    <feature.icon className="h-24 w-24 text-primary mx-auto mb-4" />
                    <p className="text-foreground/80 font-medium">
                      {feature.title} Demo
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Features Grid */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">
            Additional Features
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {additionalFeatures.map((feature) => (
              <Card key={feature.title} className="p-6 text-center hover:shadow-lg transition-shadow">
                <div className="mb-6">
                  <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center mx-auto">
                    <feature.icon className="h-6 w-6 text-accent-foreground" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Benefits Section */}
        <div className="mb-16">
          <Card className="p-8 bg-card">
            <h2 className="text-2xl font-bold text-foreground text-center mb-8">
              Why Choose MirrorMe?
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">100%</div>
                <p className="text-sm text-muted-foreground">Privacy Protected</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">7+</div>
                <p className="text-sm text-muted-foreground">Emotions Detected</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">24/7</div>
                <p className="text-sm text-muted-foreground">Available Practice</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">∞</div>
                <p className="text-sm text-muted-foreground">Patience & Support</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <Card className="p-8 bg-gradient-calm">
            <h2 className="text-2xl font-bold text-foreground mb-4">
              Ready to Experience These Features?
            </h2>
            <p className="text-lg text-foreground/80 mb-8 max-w-2xl mx-auto">
              Try our interactive demo to see how MirrorMe can support 
              emotional learning and expression.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="text-lg px-8 py-6">
                <Link to="/demo">
                  Try Interactive Demo <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-lg px-8 py-6">
                <Link to="/contact">Ask Questions</Link>
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Features;