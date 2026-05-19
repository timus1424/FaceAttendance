import React, { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Alert, AlertDescription } from './ui/alert';
import { Wifi, WifiOff, Sun, Moon, Users, AlertTriangle, CheckCircle, Bell, X } from 'lucide-react';

interface SystemStatusProps {
  className?: string;
}

interface SystemState {
  online: boolean;
  lightingQuality: 'excellent' | 'good' | 'poor' | 'very-poor';
  cameraStatus: 'ready' | 'initializing' | 'error' | 'blocked';
  multipleFaces: number;
  livenessDetection: boolean;
  lastSync: Date | null;
  notifications: Notification[];
}

interface Notification {
  id: string;
  type: 'info' | 'warning' | 'error' | 'success';
  title: string;
  message: string;
  timestamp: Date;
  dismissed?: boolean;
}

export function SystemStatus({ className = '' }: SystemStatusProps) {
  const [systemState, setSystemState] = useState<SystemState>({
    online: navigator.onLine,
    lightingQuality: 'good',
    cameraStatus: 'ready',
    multipleFaces: 0,
    livenessDetection: true,
    lastSync: new Date(),
    notifications: []
  });

  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    // Network status monitoring
    const handleOnline = () => {
      setSystemState(prev => ({ ...prev, online: true }));
      addNotification({
        type: 'success',
        title: 'Connection Restored',
        message: 'Internet connection has been restored. Syncing data...'
      });
    };

    const handleOffline = () => {
      setSystemState(prev => ({ ...prev, online: false }));
      addNotification({
        type: 'warning',
        title: 'Offline Mode',
        message: 'Working offline. Data will sync when connection is restored.'
      });
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Simulate system status changes for demo
    const statusInterval = setInterval(() => {
      setSystemState(prev => ({
        ...prev,
        lightingQuality: Math.random() > 0.8 ? 'poor' : 'good',
        multipleFaces: Math.floor(Math.random() * 4),
        lastSync: prev.online ? new Date() : prev.lastSync
      }));
    }, 5000);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      clearInterval(statusInterval);
    };
  }, []);

  const addNotification = (notification: Omit<Notification, 'id' | 'timestamp'>) => {
    const newNotification: Notification = {
      ...notification,
      id: `notif-${Date.now()}`,
      timestamp: new Date()
    };

    setSystemState(prev => ({
      ...prev,
      notifications: [newNotification, ...prev.notifications.slice(0, 9)] // Keep max 10
    }));

    // Auto-dismiss info and success notifications after 5 seconds
    if (notification.type === 'info' || notification.type === 'success') {
      setTimeout(() => {
        dismissNotification(newNotification.id);
      }, 5000);
    }
  };

  const dismissNotification = (id: string) => {
    setSystemState(prev => ({
      ...prev,
      notifications: prev.notifications.map(n => 
        n.id === id ? { ...n, dismissed: true } : n
      )
    }));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent': return 'text-[#2ECC71]';
      case 'good': return 'text-[#2ECC71]';
      case 'poor': return 'text-yellow-500';
      case 'very-poor': return 'text-red-500';
      case 'ready': return 'text-[#2ECC71]';
      case 'error': return 'text-red-500';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusIcon = (condition: string) => {
    switch (condition) {
      case 'lighting':
        return systemState.lightingQuality === 'good' || systemState.lightingQuality === 'excellent' 
          ? <Sun className="w-4 h-4" /> 
          : <Moon className="w-4 h-4" />;
      case 'network':
        return systemState.online ? <Wifi className="w-4 h-4" /> : <WifiOff className="w-4 h-4" />;
      case 'camera':
        return systemState.cameraStatus === 'ready' 
          ? <CheckCircle className="w-4 h-4" /> 
          : <AlertTriangle className="w-4 h-4" />;
      default:
        return null;
    }
  };

  const activeNotifications = systemState.notifications.filter(n => !n.dismissed);
  const unreadCount = activeNotifications.length;

  return (
    <div className={`space-y-4 ${className}`}>
      {/* System Status Card */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-medium text-foreground">System Status</h3>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <Badge 
                  variant="destructive" 
                  className="absolute -top-1 -right-1 h-5 w-5 text-xs p-0 flex items-center justify-center"
                >
                  {unreadCount}
                </Badge>
              )}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="flex items-center space-x-2">
            <div className={getStatusColor(systemState.online ? 'good' : 'error')}>
              {getStatusIcon('network')}
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Network</p>
              <p className="text-sm font-medium">
                {systemState.online ? 'Online' : 'Offline'}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <div className={getStatusColor(systemState.lightingQuality)}>
              {getStatusIcon('lighting')}
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Lighting</p>
              <p className="text-sm font-medium capitalize">
                {systemState.lightingQuality}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <div className={getStatusColor(systemState.cameraStatus)}>
              {getStatusIcon('camera')}
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Camera</p>
              <p className="text-sm font-medium capitalize">
                {systemState.cameraStatus}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <div className={systemState.multipleFaces > 1 ? 'text-yellow-500' : 'text-[#2ECC71]'}>
              <Users className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Faces</p>
              <p className="text-sm font-medium">
                {systemState.multipleFaces === 0 ? 'None' : systemState.multipleFaces}
              </p>
            </div>
          </div>
        </div>

        {!systemState.online && (
          <Alert className="mt-3 border-yellow-200 bg-yellow-50 dark:border-yellow-800 dark:bg-yellow-900/20">
            <AlertTriangle className="h-4 w-4 text-yellow-600" />
            <AlertDescription className="text-yellow-800 dark:text-yellow-200">
              Working in offline mode. Data will be synced when connection is restored.
              Last sync: {systemState.lastSync?.toLocaleTimeString() || 'Never'}
            </AlertDescription>
          </Alert>
        )}

        {systemState.lightingQuality === 'poor' && (
          <Alert className="mt-3 border-yellow-200 bg-yellow-50 dark:border-yellow-800 dark:bg-yellow-900/20">
            <Sun className="h-4 w-4 text-yellow-600" />
            <AlertDescription className="text-yellow-800 dark:text-yellow-200">
              Poor lighting conditions detected. Consider improving lighting for better face recognition accuracy.
            </AlertDescription>
          </Alert>
        )}

        {systemState.multipleFaces > 1 && (
          <Alert className="mt-3 border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-900/20">
            <Users className="h-4 w-4 text-blue-600" />
            <AlertDescription className="text-blue-800 dark:text-blue-200">
              Multiple faces detected ({systemState.multipleFaces}). Please ensure only one person is in the camera frame for accurate recognition.
            </AlertDescription>
          </Alert>
        )}
      </Card>

      {/* Notifications Panel */}
      {showNotifications && (
        <Card className="p-4 max-h-96 overflow-y-auto">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-medium text-foreground">Notifications</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowNotifications(false)}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          {activeNotifications.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-4">
              No notifications
            </p>
          ) : (
            <div className="space-y-2">
              {activeNotifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`p-3 rounded-lg border ${
                    notification.type === 'error' ? 'bg-red-50 border-red-200 dark:bg-red-900/20 dark:border-red-800' :
                    notification.type === 'warning' ? 'bg-yellow-50 border-yellow-200 dark:bg-yellow-900/20 dark:border-yellow-800' :
                    notification.type === 'success' ? 'bg-green-50 border-green-200 dark:bg-green-900/20 dark:border-green-800' :
                    'bg-blue-50 border-blue-200 dark:bg-blue-900/20 dark:border-blue-800'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="font-medium text-sm">{notification.title}</p>
                      <p className="text-xs text-muted-foreground mt-1">{notification.message}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {notification.timestamp.toLocaleTimeString()}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => dismissNotification(notification.id)}
                      className="ml-2 h-auto p-1"
                    >
                      <X className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      )}
    </div>
  );
}