import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Shield, Zap, Users, CheckCircle } from 'lucide-react';

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  const features = [
    {
      icon: <Zap className="w-8 h-8 text-[#2ECC71]" />,
      title: "Lightning Fast",
      description: "Instant face recognition in under 2 seconds"
    },
    {
      icon: <Shield className="w-8 h-8 text-[#2ECC71]" />,
      title: "Privacy First",
      description: "Your face data is encrypted & stays private"
    },
    {
      icon: <Users className="w-8 h-8 text-[#2ECC71]" />,
      title: "Classroom Ready",
      description: "Built specifically for educational environments"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % features.length);
    }, 2000);

    return () => clearInterval(timer);
  }, []);

  const handleGetStarted = () => {
    setIsLoading(true);
    setTimeout(() => {
      onComplete();
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-[#2ECC71]/10 flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center space-y-8">
        {/* Logo */}
        <div className="flex justify-center">
          <div className="w-20 h-20 bg-[#2ECC71] rounded-2xl flex items-center justify-center">
            <Users className="w-10 h-10 text-white" />
          </div>
        </div>

        {/* Main Tagline */}
        <div className="space-y-4">
          <h1 className="text-3xl font-bold text-foreground">
            Clock in without hands
          </h1>
          <p className="text-xl text-[#2ECC71] font-medium">
            — with your face
          </p>
        </div>

        {/* Animated Features */}
        <div className="h-24 flex items-center justify-center">
          <div className="text-center space-y-2 transition-all duration-500">
            <div className="flex justify-center">
              {features[currentStep].icon}
            </div>
            <h3 className="font-semibold text-foreground">
              {features[currentStep].title}
            </h3>
            <p className="text-sm text-muted-foreground">
              {features[currentStep].description}
            </p>
          </div>
        </div>

        {/* Privacy Assurance */}
        <div className="bg-card border rounded-lg p-4 space-y-3">
          <div className="flex items-center justify-center space-x-2">
            <Shield className="w-5 h-5 text-[#2ECC71]" />
            <span className="font-medium text-foreground">Privacy Guaranteed</span>
          </div>
          <div className="space-y-2 text-sm text-muted-foreground">
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-[#2ECC71]" />
              <span>Face data encrypted with AES-256</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-[#2ECC71]" />
              <span>No data shared with third parties</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-[#2ECC71]" />
              <span>GDPR & FERPA compliant</span>
            </div>
          </div>
        </div>

        {/* Get Started Button */}
        <Button
          onClick={handleGetStarted}
          disabled={isLoading}
          className="w-full bg-[#2ECC71] hover:bg-[#27AE60] text-white py-3 rounded-lg transition-colors"
        >
          {isLoading ? (
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Initializing...</span>
            </div>
          ) : (
            "Get Started"
          )}
        </Button>

        {/* Version */}
        <p className="text-xs text-muted-foreground">
          FaceTrack v2.1 • Built for educators
        </p>
      </div>
    </div>
  );
}