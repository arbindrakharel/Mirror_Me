import { Card } from "@/components/ui/card";
import { Heart, Target, Users, Lightbulb } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
            About MirrorMe
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Empowering individuals with autism through innovative AI technology 
            that makes emotional expression more accessible and understandable.
          </p>
        </div>

        {/* Mission Statement */}
        <div className="mb-16">
          <Card className="p-8 md:p-12 bg-gradient-calm">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="h-8 w-8 text-primary-foreground" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
                Our Mission
              </h2>
              <p className="text-lg text-foreground/80 max-w-2xl mx-auto">
                To create accessible technology that helps individuals with autism 
                develop emotional intelligence and social communication skills through 
                personalized, AI-powered facial expression recognition and practice.
              </p>
            </div>
          </Card>
        </div>

        {/* Key Goals */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">
            What We're Building
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="p-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary-lighter rounded-lg flex items-center justify-center flex-shrink-0">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-3">Recognition & Understanding</h3>
                  <p className="text-muted-foreground">
                    Help users identify and understand different facial expressions 
                    and emotions through real-time computer vision analysis.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="h-6 w-6 text-secondary-foreground" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-3">Safe Practice Environment</h3>
                  <p className="text-muted-foreground">
                    Provide a judgment-free space where users can practice 
                    expressing emotions at their own pace and comfort level.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center flex-shrink-0">
                  <Lightbulb className="h-6 w-6 text-accent-foreground" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-3">Personalized Learning</h3>
                  <p className="text-muted-foreground">
                    Adapt to individual needs and learning styles to provide 
                    the most effective support for each user's journey.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-success rounded-lg flex items-center justify-center flex-shrink-0">
                  <Heart className="h-6 w-6 text-success-foreground" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-3">Accessibility First</h3>
                  <p className="text-muted-foreground">
                    Design with accessibility at the core, ensuring our platform 
                    is inclusive and usable for individuals with diverse needs.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Technology Approach */}
        <div className="mb-16">
          <Card className="p-8">
            <h2 className="text-2xl font-bold text-foreground mb-6">Our Approach</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                MirrorMe combines cutting-edge computer vision technology with 
                evidence-based approaches to autism support. Our platform uses 
                advanced AI models to detect and analyze facial expressions in 
                real-time, providing immediate feedback and guidance.
              </p>
              <p>
                We prioritize user privacy and comfort, ensuring that all processing 
                happens locally on the user's device when possible. Our interface 
                is designed with input from autism advocacy groups and healthcare 
                professionals to ensure it meets the real needs of our community.
              </p>
              <p>
                The platform grows with each user, learning their preferences and 
                adapting to provide increasingly personalized support for emotional 
                expression and social communication skills.
              </p>
            </div>
          </Card>
        </div>

        {/* Vision */}
        <div className="text-center">
          <Card className="p-8 bg-card">
            <h2 className="text-2xl font-bold text-foreground mb-4">
              Our Vision for the Future
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We envision a world where technology serves as a bridge to better 
              communication and understanding, helping every individual express 
              themselves confidently and connect meaningfully with others.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default About;