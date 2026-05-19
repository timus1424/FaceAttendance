import { useState, useRef, useEffect } from 'react';
import { Camera, Play, Square, RotateCcw, CheckCircle, Users, UserCheck, Wifi, WifiOff, Sun, AlertTriangle, Target } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Checkbox } from './ui/checkbox';
import { SystemStatus } from './SystemStatus';

interface Student {
  id: number;
  name: string;
  rollNumber: string;
}

interface AttendanceSession {
  isActive: boolean;
  recognizedStudents: string[];
  startTime: Date | null;
  currentDetection?: {
    name: string;
    confidence: number;
    status: 'detecting' | 'confirmed' | 'failed';
  };
}

interface SystemStatus {
  networkConnected: boolean;
  lightingCondition: 'good' | 'poor' | 'very-poor';
  cameraStatus: 'ready' | 'initializing' | 'error';
  facesInFrame: number;
}

// Mock enrolled students data (should match the enrollment data)
const enrolledStudents: Student[] = [
  { id: 1, name: 'Emma Johnson', rollNumber: 'STU001' },
  { id: 2, name: 'Michael Chen', rollNumber: 'STU002' },
  { id: 3, name: 'Sarah Williams', rollNumber: 'STU003' },
  { id: 4, name: 'David Rodriguez', rollNumber: 'STU004' },
  { id: 5, name: 'Emily Davis', rollNumber: 'STU005' },
  { id: 6, name: 'James Wilson', rollNumber: 'STU006' },
  { id: 7, name: 'Olivia Brown', rollNumber: 'STU007' },
  { id: 8, name: 'Alexander Lee', rollNumber: 'STU008' },
  { id: 9, name: 'Isabella Garcia', rollNumber: 'STU009' },
  { id: 10, name: 'Noah Martinez', rollNumber: 'STU010' },
];

export function AttendanceCapture() {
  const [session, setSession] = useState<AttendanceSession>({
    isActive: false,
    recognizedStudents: [],
    startTime: null,
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [bulkAttendanceMode, setBulkAttendanceMode] = useState(false);
  const [selectedStudents, setSelectedStudents] = useState<Set<string>>(new Set());
  const [systemStatus, setSystemStatus] = useState<SystemStatus>({
    networkConnected: true,
    lightingCondition: 'good',
    cameraStatus: 'ready',
    facesInFrame: 0,
  });
  const [unknownFaces, setUnknownFaces] = useState<Array<{ id: string; timestamp: Date }>>([]);
  const [showCameraPreview, setShowCameraPreview] = useState(false);

  const startSession = () => {
    if (bulkAttendanceMode && selectedStudents.size === 0) {
      alert('Please select at least one student for bulk attendance.');
      return;
    }

    setSession({
      isActive: true,
      recognizedStudents: bulkAttendanceMode ? Array.from(selectedStudents) : [],
      startTime: new Date(),
    });
    
    if (!bulkAttendanceMode) {
      // Simulate face recognition process only in auto mode
      simulateFaceRecognition();
    }
  };

  const stopSession = () => {
    setSession(prev => ({
      ...prev,
      isActive: false,
    }));
    setIsProcessing(false);
  };

  const resetSession = () => {
    setSession({
      isActive: false,
      recognizedStudents: [],
      startTime: null,
    });
    setIsProcessing(false);
    setSelectedStudents(new Set());
    setUnknownFaces([]);
    setShowCameraPreview(false);
  };

  const handleUnknownFace = (faceId: string, action: 'register' | 'ignore') => {
    if (action === 'register') {
      // In a real app, this would open a registration form
      alert('Registration form would open here');
    }
    setUnknownFaces(prev => prev.filter(face => face.id !== faceId));
  };

  const simulateFaceRecognition = () => {
    setIsProcessing(true);
    setShowCameraPreview(true);
    
    // Simulate system status changes
    const statusInterval = setInterval(() => {
      setSystemStatus(prev => ({
        ...prev,
        networkConnected: Math.random() > 0.1, // 90% uptime
        lightingCondition: Math.random() > 0.8 ? 'poor' : 'good',
        facesInFrame: Math.floor(Math.random() * 3), // 0-2 faces
      }));
    }, 3000);

    // Simulate students being recognized over time with detection phases
    const recognitionInterval = setInterval(() => {
      setSession(prev => {
        if (!prev.isActive || prev.recognizedStudents.length >= enrolledStudents.length) {
          clearInterval(recognitionInterval);
          clearInterval(statusInterval);
          setIsProcessing(false);
          return prev;
        }

        const remainingStudents = enrolledStudents.filter(
          student => !prev.recognizedStudents.includes(student.name)
        );
        
        if (remainingStudents.length > 0) {
          const randomStudent = remainingStudents[Math.floor(Math.random() * remainingStudents.length)];
          const confidence = 75 + Math.random() * 25; // 75-100% confidence
          
          // 10% chance of unknown face
          if (Math.random() < 0.1) {
            setUnknownFaces(prevUnknown => [...prevUnknown, { id: `unknown-${Date.now()}`, timestamp: new Date() }]);
            return prev;
          }

          // Show detection phase
          const newSession = {
            ...prev,
            currentDetection: {
              name: randomStudent.name,
              confidence: confidence,
              status: 'detecting' as const,
            }
          };

          // After 1 second, confirm detection
          setTimeout(() => {
            setSession(current => {
              if (current.currentDetection?.name === randomStudent.name) {
                return {
                  ...current,
                  recognizedStudents: [...current.recognizedStudents, randomStudent.name],
                  currentDetection: {
                    ...current.currentDetection,
                    status: 'confirmed'
                  }
                };
              }
              return current;
            });

            // Clear detection after another second
            setTimeout(() => {
              setSession(current => ({
                ...current,
                currentDetection: undefined
              }));
            }, 1000);
          }, 1500);

          return newSession;
        }
        
        return prev;
      });
    }, 3000 + Math.random() * 4000); // Random interval between 3-7 seconds

    return () => {
      clearInterval(recognitionInterval);
      clearInterval(statusInterval);
    };
  };

  const handleStudentSelect = (studentName: string, checked: boolean) => {
    const newSelected = new Set(selectedStudents);
    if (checked) {
      newSelected.add(studentName);
    } else {
      newSelected.delete(studentName);
    }
    setSelectedStudents(newSelected);
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedStudents(new Set(enrolledStudents.map(s => s.name)));
    } else {
      setSelectedStudents(new Set());
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-background p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Attendance Capture</h1>
          <p className="text-muted-foreground">Choose between automatic face recognition or manual bulk attendance</p>
        </div>

        {/* Mode Selection */}
        <Card className="p-6 mb-8">
          <h2 className="text-xl font-semibold text-foreground mb-4">Attendance Mode</h2>
          <div className="flex gap-4">
            <Button
              onClick={() => setBulkAttendanceMode(false)}
              variant={!bulkAttendanceMode ? "default" : "outline"}
              className={!bulkAttendanceMode ? "bg-[#2ECC71] hover:bg-[#27AE60]" : ""}
            >
              <Camera className="mr-2" size={16} />
              Face Recognition
            </Button>
            <Button
              onClick={() => setBulkAttendanceMode(true)}
              variant={bulkAttendanceMode ? "default" : "outline"}
              className={bulkAttendanceMode ? "bg-[#2ECC71] hover:bg-[#27AE60]" : ""}
            >
              <UserCheck className="mr-2" size={16} />
              Bulk Attendance
            </Button>
          </div>
        </Card>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-2">
            {!bulkAttendanceMode ? (
              // Face Recognition Mode
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-foreground">Camera Feed</h2>
                  <div className="flex items-center space-x-2">
                    {systemStatus.networkConnected ? (
                      <Wifi className="w-4 h-4 text-[#2ECC71]" />
                    ) : (
                      <WifiOff className="w-4 h-4 text-red-500" />
                    )}
                    <Sun className={`w-4 h-4 ${systemStatus.lightingCondition === 'good' ? 'text-[#2ECC71]' : 'text-yellow-500'}`} />
                  </div>
                </div>
                
                <div className="aspect-video bg-muted/20 rounded-lg overflow-hidden mb-6 flex items-center justify-center relative border-2 border-dashed border-muted-foreground/20">
                  {session.isActive ? (
                    <div className="w-full h-full bg-gradient-to-br from-[#2ECC71]/20 to-[#2ECC71]/10 flex items-center justify-center relative">
                      {/* Face Detection Overlay */}
                      {session.currentDetection && (
                        <div className="absolute inset-4 border-2 border-[#2ECC71] rounded-lg animate-pulse">
                          <div className="absolute -top-8 left-0 bg-[#2ECC71] text-white px-2 py-1 rounded text-sm">
                            {session.currentDetection.status === 'detecting' && 'Detecting...'}
                            {session.currentDetection.status === 'confirmed' && '✓ Confirmed'}
                            {session.currentDetection.status === 'failed' && '✗ Failed'}
                          </div>
                          {session.currentDetection.status === 'detecting' && (
                            <div className="absolute -bottom-8 left-0 bg-black/80 text-white px-2 py-1 rounded text-xs">
                              {session.currentDetection.name} ({session.currentDetection.confidence.toFixed(1)}%)
                            </div>
                          )}
                        </div>
                      )}
                      
                      {/* Face Detection Target */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-48 h-48 border-2 border-white/30 rounded-full flex items-center justify-center">
                          <Target className="w-8 h-8 text-white/50" />
                        </div>
                      </div>
                      
                      <div className="text-center z-10">
                        <div className="w-16 h-16 border-4 border-[#2ECC71] rounded-full animate-pulse mb-4 mx-auto"></div>
                        <p className="text-[#2ECC71] font-medium">Camera Active</p>
                        <p className="text-sm text-muted-foreground">
                          {session.currentDetection ? 
                            `Processing: ${session.currentDetection.name}` : 
                            'Scanning for faces...'
                          }
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center">
                      <Camera className="mx-auto text-muted-foreground mb-4" size={64} />
                      <p className="text-muted-foreground font-medium mb-2">Camera Preview</p>
                      <p className="text-sm text-muted-foreground">Click "Start Session" to begin attendance capture</p>
                    </div>
                  )}
                  
                  {session.isActive && (
                    <>
                      <div className="absolute top-4 right-4">
                        <Badge variant="default" className="bg-red-500 animate-pulse">
                          <div className="w-2 h-2 bg-white rounded-full mr-2"></div>
                          LIVE
                        </Badge>
                      </div>
                      
                      {/* System Status Indicators */}
                      <div className="absolute top-4 left-4 space-y-1">
                        {!systemStatus.networkConnected && (
                          <Badge variant="destructive" className="text-xs">
                            <WifiOff className="w-3 h-3 mr-1" />
                            Offline Mode
                          </Badge>
                        )}
                        {systemStatus.lightingCondition === 'poor' && (
                          <Badge variant="secondary" className="text-xs bg-yellow-500 text-white">
                            <Sun className="w-3 h-3 mr-1" />
                            Poor Lighting
                          </Badge>
                        )}
                        {systemStatus.facesInFrame > 1 && (
                          <Badge variant="secondary" className="text-xs">
                            <Users className="w-3 h-3 mr-1" />
                            {systemStatus.facesInFrame} faces
                          </Badge>
                        )}
                      </div>
                    </>
                  )}
                </div>

                {/* Unknown Faces Alert */}
                {unknownFaces.length > 0 && (
                  <div className="mb-4 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                    <div className="flex items-center mb-2">
                      <AlertTriangle className="w-4 h-4 text-yellow-600 mr-2" />
                      <span className="font-medium text-yellow-800 dark:text-yellow-200">Unknown Face Detected</span>
                    </div>
                    <p className="text-sm text-yellow-700 dark:text-yellow-300 mb-3">
                      An unregistered face was detected. Would you like to register this person?
                    </p>
                    <div className="flex space-x-2">
                      <Button 
                        size="sm" 
                        onClick={() => handleUnknownFace(unknownFaces[0].id, 'register')}
                        className="bg-[#2ECC71] hover:bg-[#27AE60] text-white"
                      >
                        Register Person
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        onClick={() => handleUnknownFace(unknownFaces[0].id, 'ignore')}
                      >
                        Ignore
                      </Button>
                    </div>
                  </div>
                )}

                {/* Camera Controls */}
                <div className="flex gap-4 justify-center">
                  {!session.isActive ? (
                    <Button
                      onClick={startSession}
                      size="lg"
                      className="bg-[#2ECC71] hover:bg-[#27AE60] text-white px-8"
                    >
                      <Play size={20} className="mr-2" />
                      Start Session
                    </Button>
                  ) : (
                    <Button
                      onClick={stopSession}
                      size="lg"
                      variant="destructive"
                      className="px-8"
                    >
                      <Square size={20} className="mr-2" />
                      Stop Session
                    </Button>
                  )}
                  
                  <Button
                    onClick={resetSession}
                    size="lg"
                    variant="outline"
                    disabled={session.isActive}
                  >
                    <RotateCcw size={20} className="mr-2" />
                    Reset
                  </Button>
                </div>
              </Card>
            ) : (
              // Bulk Attendance Mode
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-foreground">Select Students</h2>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="select-all"
                      checked={selectedStudents.size === enrolledStudents.length}
                      onCheckedChange={handleSelectAll}
                    />
                    <label htmlFor="select-all" className="text-sm font-medium">
                      Select All
                    </label>
                  </div>
                </div>
                
                <div className="space-y-3 max-h-96 overflow-y-auto mb-6">
                  {enrolledStudents.map((student) => (
                    <div key={student.id} className="flex items-center space-x-3 p-3 rounded-lg bg-muted/20 hover:bg-muted/30 transition-colors">
                      <Checkbox
                        id={`student-${student.id}`}
                        checked={selectedStudents.has(student.name)}
                        onCheckedChange={(checked) => handleStudentSelect(student.name, checked as boolean)}
                      />
                      <div className="flex-1">
                        <label htmlFor={`student-${student.id}`} className="font-medium text-foreground cursor-pointer">
                          {student.name}
                        </label>
                        <p className="text-sm text-muted-foreground">
                          Roll: {student.rollNumber}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-4 justify-center">
                  <Button
                    onClick={startSession}
                    size="lg"
                    className="bg-[#2ECC71] hover:bg-[#27AE60] text-white px-8"
                    disabled={selectedStudents.size === 0}
                  >
                    <UserCheck size={20} className="mr-2" />
                    Mark Attendance ({selectedStudents.size})
                  </Button>
                  
                  <Button
                    onClick={resetSession}
                    size="lg"
                    variant="outline"
                  >
                    <RotateCcw size={20} className="mr-2" />
                    Reset
                  </Button>
                </div>
              </Card>
            )}
          </div>

          {/* Attendance Status */}
          <div className="space-y-6">
            {/* System Status */}
            <SystemStatus />
            
            {/* Session Info */}
            <Card className="p-6">
              <h3 className="font-semibold text-foreground mb-4">Session Status</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Mode:</span>
                  <Badge variant="outline">
                    {bulkAttendanceMode ? 'Bulk Attendance' : 'Face Recognition'}
                  </Badge>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status:</span>
                  <Badge variant={session.isActive ? 'default' : 'secondary'} 
                         className={session.isActive ? 'bg-[#2ECC71]' : ''}>
                    {session.isActive ? 'Active' : 'Inactive'}
                  </Badge>
                </div>
                
                {session.startTime && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Started:</span>
                    <span className="font-medium">{formatTime(session.startTime)}</span>
                  </div>
                )}
                
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Marked Present:</span>
                  <span className="font-medium text-[#2ECC71]">
                    {session.recognizedStudents.length}
                  </span>
                </div>
              </div>
            </Card>

            {/* Recognized/Selected Students */}
            <Card className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Users size={20} className="text-[#2ECC71]" />
                <h3 className="font-semibold text-foreground">
                  {bulkAttendanceMode ? 'Selected Students' : 'Detected Students'}
                </h3>
              </div>
              
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {session.recognizedStudents.length === 0 ? (
                  <p className="text-muted-foreground text-sm text-center py-4">
                    {session.isActive && !bulkAttendanceMode 
                      ? 'Waiting for faces...' 
                      : bulkAttendanceMode && selectedStudents.size > 0
                      ? 'Click "Mark Attendance" to confirm'
                      : 'No students marked present'}
                  </p>
                ) : (
                  session.recognizedStudents.map((studentName, index) => {
                    const student = enrolledStudents.find(s => s.name === studentName);
                    return (
                      <div key={index} className="flex items-center gap-3 p-3 bg-[#2ECC71]/10 rounded-lg">
                        <CheckCircle size={16} className="text-[#2ECC71] flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-foreground truncate">{studentName}</p>
                          {student && (
                            <p className="text-xs text-muted-foreground">
                              Roll: {student.rollNumber}
                            </p>
                          )}
                          <p className="text-xs text-muted-foreground">
                            {formatTime(new Date())}
                          </p>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </Card>

            {/* Quick Stats */}
            {session.recognizedStudents.length > 0 && (
              <Card className="p-6">
                <h3 className="font-semibold text-foreground mb-4">Quick Stats</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Present:</span>
                    <span className="font-bold text-[#2ECC71]">
                      {session.recognizedStudents.length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Not Marked:</span>
                    <span className="font-bold text-muted-foreground">
                      {enrolledStudents.length - session.recognizedStudents.length}
                    </span>
                  </div>
                  <div className="pt-2 border-t">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Attendance Rate:</span>
                      <span className="font-bold text-foreground">
                        {Math.round((session.recognizedStudents.length / enrolledStudents.length) * 100)}%
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}