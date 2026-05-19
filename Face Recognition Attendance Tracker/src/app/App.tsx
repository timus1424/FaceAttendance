import { useState } from 'react';
import { Navigation } from './components/Navigation';
import { Homepage } from './components/Homepage';
import { Dashboard } from './components/Dashboard';
import { StudentEnrollment } from './components/StudentEnrollment';
import { AttendanceCapture } from './components/AttendanceCapture';
import { StudentAnalytics } from './components/StudentAnalytics';
import { Footer } from './components/Footer';
import { SplashScreen } from './components/SplashScreen';
import { GamificationBadges } from './components/GamificationBadges';
import { NotificationSettings } from './components/NotificationSettings';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [showSplash, setShowSplash] = useState(true);

  const handleStartAttendance = () => {
    setCurrentPage('attendance');
  };

  const handleSplashComplete = () => {
    setShowSplash(false);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <>
            <Homepage onStartAttendance={handleStartAttendance} onPageChange={setCurrentPage} />
            <Footer />
          </>
        );
      case 'attendance':
        return <AttendanceCapture />;
      case 'dashboard':
        return <Dashboard />;
      case 'enroll':
        return <StudentEnrollment />;
      case 'analytics':
        return <StudentAnalytics />;
      case 'achievements':
        return <GamificationBadges />;
      case 'settings':
        return (
          <div className="min-h-screen bg-background p-4 sm:p-6 lg:p-8">
            <div className="max-w-4xl mx-auto">
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-foreground mb-2">Notification Settings</h1>
                <p className="text-muted-foreground">Configure how and when you receive attendance notifications</p>
              </div>
              <NotificationSettings />
            </div>
          </div>
        );
      default:
        return (
          <>
            <Homepage onStartAttendance={handleStartAttendance} onPageChange={setCurrentPage} />
            <Footer />
          </>
        );
    }
  };

  if (showSplash) {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
      <main className="flex-1">
        {renderPage()}
      </main>
    </div>
  );
}