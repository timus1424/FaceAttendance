import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Switch } from './ui/switch';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Alert, AlertDescription } from './ui/alert';
import { Bell, Mail, Phone, Calendar, Clock, Users, CheckCircle, Settings } from 'lucide-react';

interface NotificationSettingsProps {
  className?: string;
}

interface NotificationConfig {
  pushNotifications: boolean;
  emailSummaries: boolean;
  smsAlerts: boolean;
  dailySummaryTime: string;
  weeklySummaryDay: string;
  lowAttendanceThreshold: number;
  parentNotifications: boolean;
  teacherNotifications: boolean;
  adminNotifications: boolean;
  emailAddress: string;
  phoneNumber: string;
}

export function NotificationSettings({ className = '' }: NotificationSettingsProps) {
  const [config, setConfig] = useState<NotificationConfig>({
    pushNotifications: true,
    emailSummaries: true,
    smsAlerts: false,
    dailySummaryTime: '18:00',
    weeklySummaryDay: 'friday',
    lowAttendanceThreshold: 75,
    parentNotifications: true,
    teacherNotifications: true,
    adminNotifications: false,
    emailAddress: 'teacher@school.edu',
    phoneNumber: ''
  });

  const [testNotificationSent, setTestNotificationSent] = useState(false);

  const handleConfigChange = (key: keyof NotificationConfig, value: any) => {
    setConfig(prev => ({ ...prev, [key]: value }));
  };

  const sendTestNotification = () => {
    setTestNotificationSent(true);
    setTimeout(() => setTestNotificationSent(false), 3000);
  };

  const saveSettings = () => {
    // In a real app, this would save to backend
    alert('Notification settings saved successfully!');
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Test Notification */}
      {testNotificationSent && (
        <Alert className="border-[#2ECC71] bg-[#2ECC71]/10">
          <CheckCircle className="h-4 w-4 text-[#2ECC71]" />
          <AlertDescription className="text-[#2ECC71]">
            Test notification sent successfully! Check your email and phone.
          </AlertDescription>
        </Alert>
      )}

      {/* Notification Types */}
      <Card className="p-6">
        <div className="flex items-center mb-4">
          <Bell className="w-5 h-5 text-[#2ECC71] mr-2" />
          <h3 className="font-semibold text-foreground">Notification Types</h3>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">Push Notifications</Label>
              <p className="text-sm text-muted-foreground">Real-time alerts in your browser</p>
            </div>
            <Switch
              checked={config.pushNotifications}
              onCheckedChange={(checked) => handleConfigChange('pushNotifications', checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">Email Summaries</Label>
              <p className="text-sm text-muted-foreground">Daily and weekly attendance reports</p>
            </div>
            <Switch
              checked={config.emailSummaries}
              onCheckedChange={(checked) => handleConfigChange('emailSummaries', checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">SMS Alerts</Label>
              <p className="text-sm text-muted-foreground">Text message notifications for urgent issues</p>
            </div>
            <Switch
              checked={config.smsAlerts}
              onCheckedChange={(checked) => handleConfigChange('smsAlerts', checked)}
            />
          </div>
        </div>
      </Card>

      {/* Contact Information */}
      <Card className="p-6">
        <div className="flex items-center mb-4">
          <Mail className="w-5 h-5 text-[#2ECC71] mr-2" />
          <h3 className="font-semibold text-foreground">Contact Information</h3>
        </div>
        
        <div className="space-y-4">
          <div>
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              type="email"
              value={config.emailAddress}
              onChange={(e) => handleConfigChange('emailAddress', e.target.value)}
              placeholder="your.email@school.edu"
              className="mt-1"
            />
          </div>

          <div>
            <Label htmlFor="phone">Phone Number (for SMS)</Label>
            <Input
              id="phone"
              type="tel"
              value={config.phoneNumber}
              onChange={(e) => handleConfigChange('phoneNumber', e.target.value)}
              placeholder="+1 (555) 123-4567"
              className="mt-1"
              disabled={!config.smsAlerts}
            />
          </div>
        </div>
      </Card>

      {/* Schedule Settings */}
      <Card className="p-6">
        <div className="flex items-center mb-4">
          <Clock className="w-5 h-5 text-[#2ECC71] mr-2" />
          <h3 className="font-semibold text-foreground">Schedule & Timing</h3>
        </div>
        
        <div className="space-y-4">
          <div>
            <Label htmlFor="dailySummary">Daily Summary Time</Label>
            <Input
              id="dailySummary"
              type="time"
              value={config.dailySummaryTime}
              onChange={(e) => handleConfigChange('dailySummaryTime', e.target.value)}
              className="mt-1 max-w-xs"
              disabled={!config.emailSummaries}
            />
            <p className="text-sm text-muted-foreground mt-1">
              When to send daily attendance summaries
            </p>
          </div>

          <div>
            <Label htmlFor="weeklySummary">Weekly Summary Day</Label>
            <Select
              value={config.weeklySummaryDay}
              onValueChange={(value) => handleConfigChange('weeklySummaryDay', value)}
              disabled={!config.emailSummaries}
            >
              <SelectTrigger className="mt-1 max-w-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="monday">Monday</SelectItem>
                <SelectItem value="tuesday">Tuesday</SelectItem>
                <SelectItem value="wednesday">Wednesday</SelectItem>
                <SelectItem value="thursday">Thursday</SelectItem>
                <SelectItem value="friday">Friday</SelectItem>
                <SelectItem value="saturday">Saturday</SelectItem>
                <SelectItem value="sunday">Sunday</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-sm text-muted-foreground mt-1">
              When to send weekly attendance reports
            </p>
          </div>

          <div>
            <Label htmlFor="threshold">Low Attendance Alert Threshold</Label>
            <div className="flex items-center space-x-3 mt-1">
              <Input
                id="threshold"
                type="number"
                min="0"
                max="100"
                value={config.lowAttendanceThreshold}
                onChange={(e) => handleConfigChange('lowAttendanceThreshold', parseInt(e.target.value))}
                className="max-w-xs"
              />
              <span className="text-sm text-muted-foreground">%</span>
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              Send alerts when student attendance falls below this percentage
            </p>
          </div>
        </div>
      </Card>

      {/* Recipient Settings */}
      <Card className="p-6">
        <div className="flex items-center mb-4">
          <Users className="w-5 h-5 text-[#2ECC71] mr-2" />
          <h3 className="font-semibold text-foreground">Who Gets Notifications</h3>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">Parent Notifications</Label>
              <p className="text-sm text-muted-foreground">Send alerts to parents about their child's attendance</p>
            </div>
            <Switch
              checked={config.parentNotifications}
              onCheckedChange={(checked) => handleConfigChange('parentNotifications', checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">Teacher Notifications</Label>
              <p className="text-sm text-muted-foreground">Send summaries to teachers and instructors</p>
            </div>
            <Switch
              checked={config.teacherNotifications}
              onCheckedChange={(checked) => handleConfigChange('teacherNotifications', checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">Admin Notifications</Label>
              <p className="text-sm text-muted-foreground">Send reports to school administrators</p>
            </div>
            <Switch
              checked={config.adminNotifications}
              onCheckedChange={(checked) => handleConfigChange('adminNotifications', checked)}
            />
          </div>
        </div>
      </Card>

      {/* Preview Section */}
      <Card className="p-6 bg-gradient-to-r from-[#2ECC71]/5 to-[#2ECC71]/10 border-[#2ECC71]/20">
        <div className="flex items-center mb-4">
          <Mail className="w-5 h-5 text-[#2ECC71] mr-2" />
          <h3 className="font-semibold text-foreground">Notification Preview</h3>
        </div>
        
        <div className="space-y-3">
          <div className="p-3 bg-background rounded-lg border">
            <div className="flex items-center justify-between mb-2">
              <Badge variant="outline" className="bg-[#2ECC71]/10 text-[#2ECC71]">Daily Summary</Badge>
              <span className="text-xs text-muted-foreground">{config.dailySummaryTime}</span>
            </div>
            <p className="text-sm font-medium">Daily Attendance Report - Math Class</p>
            <p className="text-xs text-muted-foreground">15/15 students present (100% attendance)</p>
          </div>

          <div className="p-3 bg-background rounded-lg border">
            <div className="flex items-center justify-between mb-2">
              <Badge variant="destructive" className="text-xs">Low Attendance Alert</Badge>
              <span className="text-xs text-muted-foreground">Real-time</span>
            </div>
            <p className="text-sm font-medium">John Doe - Attendance Below Threshold</p>
            <p className="text-xs text-muted-foreground">Current attendance: 72% (below {config.lowAttendanceThreshold}%)</p>
          </div>
        </div>
      </Card>

      {/* Actions */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={sendTestNotification}
          disabled={testNotificationSent}
        >
          <Bell className="w-4 h-4 mr-2" />
          {testNotificationSent ? 'Test Sent!' : 'Send Test Notification'}
        </Button>

        <Button
          onClick={saveSettings}
          className="bg-[#2ECC71] hover:bg-[#27AE60] text-white"
        >
          <Settings className="w-4 h-4 mr-2" />
          Save Settings
        </Button>
      </div>
    </div>
  );
}