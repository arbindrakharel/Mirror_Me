import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Camera, 
  Play, 
  Pause, 
  RotateCcw, 
  Settings,
  Smile,
  Frown,
  Meh,
  AlertCircle
} from "lucide-react";
import demoPreview from "@/assets/demo-preview.jpg";

const Demo = () => {
  const [isActive, setIsActive] = useState(false);
  const [detectedEmotion, setDetectedEmotion] = useState("neutral");
  const [confidence, setConfidence] = useState(85);

  const emotions = [
    { name: "happy", icon: Smile, color: "bg-green-100 text-green-800", description: "Joyful expression detected" },
    { name: "sad", icon: Frown, color: "bg-blue-100 text-blue-800", description: "Melancholy expression detected" },
    { name: "neutral", icon: Meh, color: "bg-gray-100 text-gray-800", description: "Calm, neutral expression" },
    { name: "surprised", icon: AlertCircle, color: "bg-yellow-100 text-yellow-800", description: "Surprised expression detected" }
  ];

  const currentEmotion = emotions.find(e => e.name === detectedEmotion) || emotions[2];

  const simulateDetection = () => {
    const randomEmotion = emotions[Math.floor(Math.random() * emotions.length)];
    setDetectedEmotion(randomEmotion.name);
    setConfidence(Math.floor(Math.random() * 20) + 80);
  };

  const toggleDemo = () => {
    setIsActive(!isActive);
    if (!isActive) {
      // Simulate detection when starting
      const interval = setInterval(simulateDetection, 2000);
      setTimeout(() => clearInterval(interval), 10000); // Stop after 10 seconds
    }
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
            Try the Demo
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Experience MirrorMe's emotion detection capabilities with this 
            interactive demonstration. Note: This is a UI prototype - actual 
            camera functionality will be implemented in the full version.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Demo Interface */}
          <div className="lg:col-span-2">
            <Card className="p-6">
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-semibold">Camera Preview</h2>
                  <div className="flex items-center space-x-2">
                    <Badge variant={isActive ? "default" : "secondary"}>
                      {isActive ? "Active" : "Inactive"}
                    </Badge>
                    <Button variant="outline" size="sm">
                      <Settings className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Camera Preview Area */}
              <div className="relative bg-muted rounded-xl aspect-video mb-6 overflow-hidden">
                <img 
                  src={demoPreview} 
                  alt="Demo interface preview"
                  className="w-full h-full object-cover"
                />
                
                {/* Overlay when active */}
                {isActive && (
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4 max-w-sm mx-4">
                      <div className="flex items-center space-x-3">
                        <currentEmotion.icon className="h-8 w-8 text-primary" />
                        <div>
                          <p className="font-semibold capitalize">{detectedEmotion}</p>
                          <p className="text-sm text-muted-foreground">
                            Confidence: {confidence}%
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Camera icon when inactive */}
                {!isActive && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <Camera className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">Camera preview will appear here</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Controls */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  onClick={toggleDemo}
                  size="lg" 
                  className="flex-1"
                >
                  {isActive ? (
                    <>
                      <Pause className="mr-2 h-5 w-5" />
                      Stop Demo
                    </>
                  ) : (
                    <>
                      <Play className="mr-2 h-5 w-5" />
                      Start Demo
                    </>
                  )}
                </Button>
                
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={simulateDetection}
                  disabled={!isActive}
                >
                  <RotateCcw className="mr-2 h-5 w-5" />
                  Simulate Detection
                </Button>
              </div>
            </Card>
          </div>

          {/* Results Panel */}
          <div className="space-y-6">
            {/* Current Detection */}
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4">Current Detection</h3>
              
              {isActive ? (
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className={`w-12 h-12 rounded-full ${currentEmotion.color} flex items-center justify-center`}>
                      <currentEmotion.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="font-semibold capitalize">{detectedEmotion}</p>
                      <p className="text-sm text-muted-foreground">
                        {currentEmotion.description}
                      </p>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Confidence</span>
                      <span>{confidence}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-500"
                        style={{ width: `${confidence}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Camera className="h-12 w-12 mx-auto mb-2" />
                  <p>Start the demo to see emotion detection</p>
                </div>
              )}
            </Card>

            {/* Available Emotions */}
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4">Detectable Emotions</h3>
              <div className="space-y-3">
                {emotions.map((emotion) => (
                  <div 
                    key={emotion.name}
                    className={`flex items-center space-x-3 p-3 rounded-lg transition-colors ${
                      detectedEmotion === emotion.name && isActive 
                        ? 'bg-primary-lighter' 
                        : 'hover:bg-muted'
                    }`}
                  >
                    <emotion.icon className="h-5 w-5 text-muted-foreground" />
                    <span className="capitalize font-medium">{emotion.name}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Demo Info */}
            <Card className="p-6 bg-accent/50">
              <h3 className="text-lg font-semibold mb-3">Demo Information</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>• This is a UI prototype demonstration</p>
                <p>• Actual camera integration coming soon</p>
                <p>• Real-time detection will be more accurate</p>
                <p>• Privacy-first: all processing on-device</p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Demo;