import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Alert, AlertDescription } from './ui/alert';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Calendar, TrendingUp, TrendingDown, Target, Award, AlertTriangle, CheckCircle, Clock, BookOpen } from 'lucide-react';

// Mock data for demonstration
const mockStudentData = {
  name: "Alex Johnson",
  rollNumber: "CS2023001",
  currentAttendance: 78,
  totalClasses: 120,
  attendedClasses: 94,
  requiredAttendance: 75,
  semester: "Fall 2024",
  subjects: [
    { name: "Data Structures", attendance: 85, classes: 30, attended: 26, grade: "A-" },
    { name: "Database Systems", attendance: 72, classes: 25, attended: 18, grade: "B+" },
    { name: "Web Development", attendance: 80, classes: 35, attended: 28, grade: "A" },
    { name: "Computer Networks", attendance: 75, classes: 30, attended: 22, grade: "B+" }
  ],
  monthlyTrend: [
    { month: "Aug", attendance: 85, classes: 20 },
    { month: "Sep", attendance: 82, classes: 25 },
    { month: "Oct", attendance: 75, classes: 30 },
    { month: "Nov", attendance: 70, classes: 25 },
    { month: "Dec", attendance: 78, classes: 20 }
  ],
  weeklyPattern: [
    { day: "Mon", attendance: 90 },
    { day: "Tue", attendance: 85 },
    { day: "Wed", attendance: 75 },
    { day: "Thu", attendance: 80 },
    { day: "Fri", attendance: 65 },
    { day: "Sat", attendance: 70 }
  ],
  recentAttendance: [
    { date: "2024-12-09", subject: "Data Structures", status: "Present" },
    { date: "2024-12-08", subject: "Web Development", status: "Absent" },
    { date: "2024-12-07", subject: "Database Systems", status: "Present" },
    { date: "2024-12-06", subject: "Computer Networks", status: "Present" },
    { date: "2024-12-05", subject: "Data Structures", status: "Absent" },
  ]
};

const COLORS = ['#2ECC71', '#E74C3C', '#F39C12', '#3498DB'];

export function StudentAnalytics() {
  const [selectedSubject, setSelectedSubject] = useState('all');
  
  const student = mockStudentData;
  const attendanceStatus = student.currentAttendance >= student.requiredAttendance ? 'good' : 'warning';
  const classesToReachTarget = Math.max(0, Math.ceil((student.requiredAttendance * student.totalClasses / 100) - student.attendedClasses));
  
  const getGradeImpact = (attendance: number) => {
    if (attendance >= 90) return { impact: "Very Positive", color: "text-green-600", description: "Excellent attendance supports high performance" };
    if (attendance >= 80) return { impact: "Positive", color: "text-green-500", description: "Good attendance contributes to solid grades" };
    if (attendance >= 70) return { impact: "Neutral", color: "text-yellow-500", description: "Adequate attendance with room for improvement" };
    return { impact: "Concerning", color: "text-red-500", description: "Low attendance may negatively impact performance" };
  };

  const gradeImpact = getGradeImpact(student.currentAttendance);

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Attendance Analytics</h1>
              <p className="text-muted-foreground">
                Welcome back, {student.name} • Roll No: {student.rollNumber}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">{student.semester}</p>
              <p className="font-semibold">Overall: {student.currentAttendance}%</p>
            </div>
          </div>
        </div>

        {/* Quick Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Current Attendance</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold mb-2">{student.currentAttendance}%</div>
              <Progress value={student.currentAttendance} className="mb-2" />
              <p className="text-xs text-muted-foreground">
                {student.attendedClasses} of {student.totalClasses} classes
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Status</CardTitle>
              {attendanceStatus === 'good' ? (
                <CheckCircle className="h-4 w-4 text-green-600" />
              ) : (
                <AlertTriangle className="h-4 w-4 text-yellow-500" />
              )}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold mb-2">
                <Badge variant={attendanceStatus === 'good' ? 'default' : 'destructive'}>
                  {attendanceStatus === 'good' ? 'On Track' : 'At Risk'}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">
                Required: {student.requiredAttendance}%
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Grade Impact</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold mb-2">
                <span className={gradeImpact.color}>{gradeImpact.impact}</span>
              </div>
              <p className="text-xs text-muted-foreground">
                {gradeImpact.description}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Action Needed</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold mb-2">
                {classesToReachTarget === 0 ? (
                  <span className="text-green-600">None</span>
                ) : (
                  <span className="text-orange-600">{classesToReachTarget}</span>
                )}
              </div>
              <p className="text-xs text-muted-foreground">
                {classesToReachTarget === 0 
                  ? 'Meeting requirements' 
                  : `Classes needed to reach ${student.requiredAttendance}%`}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Alerts */}
        {attendanceStatus === 'warning' && (
          <Alert className="mb-8">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              Your attendance is below the required {student.requiredAttendance}%. 
              You need to attend at least {classesToReachTarget} more classes to meet the minimum requirement.
            </AlertDescription>
          </Alert>
        )}

        <Tabs defaultValue="overview" className="space-y-8">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="trends">Trends</TabsTrigger>
            <TabsTrigger value="subjects">By Subject</TabsTrigger>
            <TabsTrigger value="insights">Insights</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Attendance Trends */}
            <Card>
              <CardHeader>
                <CardTitle>Attendance Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={student.monthlyTrend}>
                      <defs>
                        <linearGradient id="colorAttendance" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#2ECC71" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#2ECC71" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis domain={[0, 100]} />
                      <Tooltip formatter={(value) => [`${value}%`, 'Attendance']} />
                      <Area 
                        type="monotone" 
                        dataKey="attendance" 
                        stroke="#2ECC71" 
                        strokeWidth={2}
                        fillOpacity={1} 
                        fill="url(#colorAttendance)" 
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Weekly Pattern */}
            <Card>
              <CardHeader>
                <CardTitle>Weekly Attendance Pattern</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={student.weeklyPattern}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="day" />
                      <YAxis domain={[0, 100]} />
                      <Tooltip formatter={(value) => [`${value}%`, 'Attendance']} />
                      <Bar dataKey="attendance" fill="#2ECC71" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="trends" className="space-y-6">
            {/* Detailed Trend Analysis */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Monthly Progress</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={student.monthlyTrend}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis domain={[0, 100]} />
                        <Tooltip />
                        <Line 
                          type="monotone" 
                          dataKey="attendance" 
                          stroke="#2ECC71" 
                          strokeWidth={3}
                          dot={{ fill: '#2ECC71', strokeWidth: 2, r: 4 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {student.recentAttendance.map((record, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                        <div>
                          <p className="font-medium">{record.subject}</p>
                          <p className="text-sm text-muted-foreground">{record.date}</p>
                        </div>
                        <Badge variant={record.status === 'Present' ? 'default' : 'destructive'}>
                          {record.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="subjects" className="space-y-6">
            {/* Subject-wise Analysis */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Subject-wise Attendance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {student.subjects.map((subject, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <h4 className="font-medium">{subject.name}</h4>
                          <div className="flex items-center gap-2">
                            <Badge>{subject.grade}</Badge>
                            <span className="text-sm font-medium">{subject.attendance}%</span>
                          </div>
                        </div>
                        <Progress value={subject.attendance} />
                        <p className="text-xs text-muted-foreground">
                          {subject.attended} of {subject.classes} classes
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Grade vs Attendance Correlation</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={student.subjects}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                        <YAxis domain={[0, 100]} />
                        <Tooltip />
                        <Bar dataKey="attendance" fill="#2ECC71" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="insights" className="space-y-6">
            {/* Insights and Recommendations */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Performance Insights
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-green-50 rounded-lg">
                    <h4 className="font-semibold text-green-800">Strengths</h4>
                    <ul className="text-sm text-green-700 mt-2 space-y-1">
                      <li>• Consistent Monday attendance (90%)</li>
                      <li>• Strong performance in Data Structures</li>
                      <li>• Good correlation between attendance and grades</li>
                    </ul>
                  </div>
                  
                  <div className="p-4 bg-yellow-50 rounded-lg">
                    <h4 className="font-semibold text-yellow-800">Areas for Improvement</h4>
                    <ul className="text-sm text-yellow-700 mt-2 space-y-1">
                      <li>• Friday attendance needs attention (65%)</li>
                      <li>• Database Systems attendance below average</li>
                      <li>• Declining trend in recent months</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5" />
                    Recommendations
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="p-3 border rounded-lg">
                      <h4 className="font-semibold flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        Immediate Actions
                      </h4>
                      <ul className="text-sm text-muted-foreground mt-2 space-y-1">
                        <li>• Focus on Friday classes to improve weekly average</li>
                        <li>• Attend next 3 Database Systems classes</li>
                      </ul>
                    </div>

                    <div className="p-3 border rounded-lg">
                      <h4 className="font-semibold flex items-center gap-2">
                        <Award className="h-4 w-4" />
                        Long-term Goals
                      </h4>
                      <ul className="text-sm text-muted-foreground mt-2 space-y-1">
                        <li>• Target 85% overall attendance by semester end</li>
                        <li>• Maintain perfect Monday attendance streak</li>
                        <li>• Improve Database Systems to match other subjects</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Goal Setting */}
            <Card>
              <CardHeader>
                <CardTitle>Set Attendance Goals</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 border rounded-lg text-center">
                    <h4 className="font-semibold">Current Semester</h4>
                    <p className="text-2xl font-bold text-green-600 mt-2">80%</p>
                    <Button size="sm" variant="outline" className="mt-2">
                      Update Goal
                    </Button>
                  </div>
                  <div className="p-4 border rounded-lg text-center">
                    <h4 className="font-semibold">Next Month</h4>
                    <p className="text-2xl font-bold text-blue-600 mt-2">85%</p>
                    <Button size="sm" variant="outline" className="mt-2">
                      Set Goal
                    </Button>
                  </div>
                  <div className="p-4 border rounded-lg text-center">
                    <h4 className="font-semibold">Academic Year</h4>
                    <p className="text-2xl font-bold text-purple-600 mt-2">90%</p>
                    <Button size="sm" variant="outline" className="mt-2">
                      Set Goal
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}