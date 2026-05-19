import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { 
  FileSpreadsheet, 
  Download, 
  Upload, 
  CheckCircle, 
  AlertCircle, 
  ExternalLink,
  Copy,
  RefreshCw
} from 'lucide-react';
import { Alert, AlertDescription } from './ui/alert';
import { toast } from 'sonner@2.0.3';

interface GoogleSheetsIntegrationProps {
  onClose: () => void;
}

export function GoogleSheetsIntegration({ onClose }: GoogleSheetsIntegrationProps) {
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [sheetUrl, setSheetUrl] = useState('');
  const [connectionStatus, setConnectionStatus] = useState<'idle' | 'connecting' | 'connected' | 'error'>('idle');

  // Mock data for demonstration
  const mockStudentData = [
    { id: 1, name: 'Alice Johnson', email: 'alice@school.edu', class: '10A', enrollment_date: '2024-01-15' },
    { id: 2, name: 'Bob Smith', email: 'bob@school.edu', class: '10B', enrollment_date: '2024-01-16' },
    { id: 3, name: 'Carol Davis', email: 'carol@school.edu', class: '10A', enrollment_date: '2024-01-17' },
  ];

  const mockAttendanceData = [
    { student_id: 1, student_name: 'Alice Johnson', date: '2024-01-22', status: 'Present', time: '09:15 AM' },
    { student_id: 2, student_name: 'Bob Smith', date: '2024-01-22', status: 'Present', time: '09:18 AM' },
    { student_id: 3, student_name: 'Carol Davis', date: '2024-01-22', status: 'Absent', time: '-' },
  ];

  const handleConnectToSheets = async () => {
    setIsLoading(true);
    setConnectionStatus('connecting');
    
    // Simulate API call
    setTimeout(() => {
      setIsConnected(true);
      setConnectionStatus('connected');
      setIsLoading(false);
      setSheetUrl('https://docs.google.com/spreadsheets/d/1ABC...XYZ/edit');
      toast.success('Successfully connected to Google Sheets!');
    }, 2000);
  };

  const handleExportData = async (dataType: 'students' | 'attendance') => {
    setIsLoading(true);
    
    // Simulate export process
    setTimeout(() => {
      setIsLoading(false);
      toast.success(`${dataType === 'students' ? 'Student' : 'Attendance'} data exported successfully!`);
    }, 1500);
  };

  const copySheetUrl = () => {
    if (sheetUrl) {
      navigator.clipboard.writeText(sheetUrl);
      toast.success('Sheet URL copied to clipboard!');
    }
  };

  const formatDataForPreview = (data: any[], type: 'students' | 'attendance') => {
    if (type === 'students') {
      return data.map(student => ({
        'Student ID': student.id,
        'Name': student.name,
        'Email': student.email,
        'Class': student.class,
        'Enrollment Date': student.enrollment_date
      }));
    } else {
      return data.map(record => ({
        'Student ID': record.student_id,
        'Student Name': record.student_name,
        'Date': record.date,
        'Status': record.status,
        'Time': record.time
      }));
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#2ECC71]/10 rounded-lg flex items-center justify-center">
                <FileSpreadsheet className="text-[#2ECC71]" size={20} />
              </div>
              <div>
                <CardTitle>Google Sheets Integration</CardTitle>
                <CardDescription>
                  Export and sync your attendance data with Google Sheets
                </CardDescription>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={onClose}>
              ✕
            </Button>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Connection Status */}
          <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
            <div className="flex items-center gap-3">
              <div className={`w-3 h-3 rounded-full ${
                connectionStatus === 'connected' ? 'bg-green-500' : 
                connectionStatus === 'connecting' ? 'bg-yellow-500' : 
                connectionStatus === 'error' ? 'bg-red-500' : 'bg-gray-400'
              }`} />
              <span className="font-medium">
                {connectionStatus === 'connected' ? 'Connected to Google Sheets' :
                 connectionStatus === 'connecting' ? 'Connecting...' :
                 connectionStatus === 'error' ? 'Connection Failed' :
                 'Not Connected'}
              </span>
              {connectionStatus === 'connected' && (
                <Badge variant="secondary" className="bg-green-100 text-green-800">
                  <CheckCircle size={12} className="mr-1" />
                  Active
                </Badge>
              )}
            </div>
            
            {!isConnected ? (
              <Button 
                onClick={handleConnectToSheets}
                disabled={isLoading}
                className="bg-[#2ECC71] hover:bg-[#27AE60]"
              >
                {isLoading ? (
                  <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Upload className="mr-2 h-4 w-4" />
                )}
                Connect to Google Sheets
              </Button>
            ) : (
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={copySheetUrl}
                >
                  <Copy size={14} className="mr-1" />
                  Copy URL
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => window.open(sheetUrl, '_blank')}
                >
                  <ExternalLink size={14} className="mr-1" />
                  Open Sheet
                </Button>
              </div>
            )}
          </div>

          {isConnected && (
            <>
              <Separator />
              
              {/* Export Options */}
              <Tabs defaultValue="students" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="students">Student Data</TabsTrigger>
                  <TabsTrigger value="attendance">Attendance Records</TabsTrigger>
                </TabsList>
                
                <TabsContent value="students" className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">Student Information</h3>
                      <p className="text-sm text-muted-foreground">
                        Export enrolled student profiles and contact information
                      </p>
                    </div>
                    <Button
                      onClick={() => handleExportData('students')}
                      disabled={isLoading}
                      variant="outline"
                    >
                      {isLoading ? (
                        <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                      ) : (
                        <Download className="mr-2 h-4 w-4" />
                      )}
                      Export Students
                    </Button>
                  </div>
                  
                  {/* Data Preview */}
                  <div className="border rounded-lg p-4 bg-muted/20">
                    <h4 className="font-medium mb-3">Data Preview ({mockStudentData.length} records)</h4>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b">
                            {Object.keys(formatDataForPreview(mockStudentData, 'students')[0] || {}).map(key => (
                              <th key={key} className="text-left p-2 font-medium">{key}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {formatDataForPreview(mockStudentData.slice(0, 3), 'students').map((row, index) => (
                            <tr key={index} className="border-b">
                              {Object.values(row).map((value, i) => (
                                <td key={i} className="p-2">{value as string}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="attendance" className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">Attendance Records</h3>
                      <p className="text-sm text-muted-foreground">
                        Export daily attendance logs and tracking data
                      </p>
                    </div>
                    <Button
                      onClick={() => handleExportData('attendance')}
                      disabled={isLoading}
                      variant="outline"
                    >
                      {isLoading ? (
                        <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                      ) : (
                        <Download className="mr-2 h-4 w-4" />
                      )}
                      Export Attendance
                    </Button>
                  </div>
                  
                  {/* Data Preview */}
                  <div className="border rounded-lg p-4 bg-muted/20">
                    <h4 className="font-medium mb-3">Data Preview ({mockAttendanceData.length} records)</h4>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b">
                            {Object.keys(formatDataForPreview(mockAttendanceData, 'attendance')[0] || {}).map(key => (
                              <th key={key} className="text-left p-2 font-medium">{key}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {formatDataForPreview(mockAttendanceData, 'attendance').map((row, index) => (
                            <tr key={index} className="border-b">
                              {Object.values(row).map((value, i) => (
                                <td key={i} className="p-2">{value as string}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>

              <Separator />

              {/* Additional Settings */}
              <div className="space-y-4">
                <h3 className="font-semibold">Export Settings</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="auto-sync">Auto-Sync Frequency</Label>
                    <select 
                      id="auto-sync"
                      className="w-full p-2 border rounded-md bg-background"
                    >
                      <option value="manual">Manual only</option>
                      <option value="daily">Daily</option>
                      <option value="weekly">Weekly</option>
                      <option value="realtime">Real-time</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sheet-name">Sheet Name Prefix</Label>
                    <Input 
                      id="sheet-name"
                      placeholder="AttendTrack_"
                      defaultValue="AttendTrack_"
                    />
                  </div>
                </div>
              </div>

              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  Make sure your Google account has permission to create and edit spreadsheets. 
                  Data will be organized into separate sheets for students and attendance records.
                </AlertDescription>
              </Alert>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}