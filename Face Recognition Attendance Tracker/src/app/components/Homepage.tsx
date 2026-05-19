import { Camera, CheckCircle, Users, Clock, TrendingUp, BarChart3, Target } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { ImageSlideshow } from './ImageSlideshow';

interface HomepageProps {
  onStartAttendance: () => void;
  onPageChange?: (page: string) => void;
}

export function Homepage({ onStartAttendance, onPageChange }: HomepageProps) {
  const features = [
    {
      icon: Camera,
      title: 'Face Recognition',
      description: 'Automated attendance using advanced facial recognition technology'
    },
    {
      icon: CheckCircle,
      title: 'Instant Marking',
      description: 'Mark attendance in seconds, not minutes'
    },
    {
      icon: Users,
      title: 'Student Management',
      description: 'Easy enrollment and management of student profiles'
    },
    {
      icon: Clock,
      title: 'Real-time Status',
      description: 'Live attendance tracking and instant updates'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Automated Attendance.
                <span className="text-[#2ECC71] block">Smarter Classrooms.</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl">
                Streamline your attendance process with AI-powered face recognition. 
                Save time, reduce errors, and focus on what matters most - teaching.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={onStartAttendance}
                size="lg"
                className="bg-[#2ECC71] hover:bg-[#27AE60] text-white px-8 py-4 text-lg"
              >
                <Camera className="mr-2" size={20} />
                Start Attendance
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="px-8 py-4 text-lg border-[#2ECC71] text-[#2ECC71] hover:bg-[#2ECC71]/10"
              >
                Learn More
              </Button>
            </div>
          </div>
          
          <div className="relative">
            <ImageSlideshow />
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-muted/30 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Choose AttendTrack?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Modern attendance tracking designed specifically for today's classrooms
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="p-6 text-center border-0 shadow-sm">
                <div className="w-12 h-12 bg-[#2ECC71]/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="text-[#2ECC71]" size={24} />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Student Analytics Section */}
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-[#2ECC71]/10 to-[#27AE60]/10 rounded-2xl p-8 md:p-12">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Track Your Progress
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Students can now analyze their attendance patterns, understand grade impacts, 
                and get personalized recommendations
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="text-center">
                <div className="w-16 h-16 bg-[#2ECC71]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BarChart3 className="text-[#2ECC71]" size={32} />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Attendance Insights
                </h3>
                <p className="text-muted-foreground text-sm">
                  Visualize your attendance patterns with interactive charts and trends
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-[#2ECC71]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="text-[#2ECC71]" size={32} />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Grade Correlation
                </h3>
                <p className="text-muted-foreground text-sm">
                  Understand how your attendance directly impacts academic performance
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-[#2ECC71]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="text-[#2ECC71]" size={32} />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Smart Recommendations
                </h3>
                <p className="text-muted-foreground text-sm">
                  Get actionable insights and goals to improve your attendance rate
                </p>
              </div>
            </div>
            
            <div className="text-center">
              <Button 
                onClick={() => onPageChange?.('analytics')}
                size="lg"
                className="bg-[#2ECC71] hover:bg-[#27AE60] text-white px-8 py-4 text-lg"
              >
                <TrendingUp className="mr-2" size={20} />
                View My Analytics
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}