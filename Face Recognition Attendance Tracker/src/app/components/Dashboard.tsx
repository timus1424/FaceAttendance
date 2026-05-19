import { Users, UserCheck, UserX, Clock, FileSpreadsheet, Search, Trophy, Zap, Award } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { GoogleSheetsIntegration } from './GoogleSheetsIntegration';
import { useState } from 'react';

// Mock data for demonstration
const studentsData = [
  { id: 1, name: 'Emma Johnson', rollNumber: 'STU001', status: 'Present', markedAt: '9:15 AM' },
  { id: 2, name: 'Michael Chen', rollNumber: 'STU002', status: 'Present', markedAt: '9:12 AM' },
  { id: 3, name: 'Sarah Williams', rollNumber: 'STU003', status: 'Absent', markedAt: null },
  { id: 4, name: 'David Rodriguez', rollNumber: 'STU004', status: 'Present', markedAt: '9:18 AM' },
  { id: 5, name: 'Emily Davis', rollNumber: 'STU005', status: 'Present', markedAt: '9:10 AM' },
  { id: 6, name: 'James Wilson', rollNumber: 'STU006', status: 'Absent', markedAt: null },
  { id: 7, name: 'Olivia Brown', rollNumber: 'STU007', status: 'Present', markedAt: '9:14 AM' },
  { id: 8, name: 'Alexander Lee', rollNumber: 'STU008', status: 'Present', markedAt: '9:16 AM' },
  { id: 9, name: 'Isabella Garcia', rollNumber: 'STU009', status: 'Absent', markedAt: null },
  { id: 10, name: 'Noah Martinez', rollNumber: 'STU010', status: 'Present', markedAt: '9:13 AM' },
  { id: 11, name: 'Sophia Thompson', rollNumber: 'STU011', status: 'Present', markedAt: '9:17 AM' },
  { id: 12, name: 'William Anderson', rollNumber: 'STU012', status: 'Absent', markedAt: null },
  { id: 13, name: 'Ava Taylor', rollNumber: 'STU013', status: 'Present', markedAt: '9:11 AM' },
  { id: 14, name: 'Ethan Moore', rollNumber: 'STU014', status: 'Present', markedAt: '9:19 AM' },
  { id: 15, name: 'Mia Jackson', rollNumber: 'STU015', status: 'Absent', markedAt: null },
];

export function Dashboard() {
  const [showSheetsIntegration, setShowSheetsIntegration] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const totalStudents = studentsData.length;
  const presentStudents = studentsData.filter(student => student.status === 'Present').length;
  const absentStudents = totalStudents - presentStudents;
  const attendanceRate = Math.round((presentStudents / totalStudents) * 100);

  // Filter students based on search query
  const filteredStudents = studentsData.filter(student =>
    student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.rollNumber.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
            <p className="text-muted-foreground">Monday, September 3, 2025 - Period 1</p>
          </div>
          <Button
            onClick={() => setShowSheetsIntegration(true)}
            className="bg-[#2ECC71] hover:bg-[#27AE60]"
          >
            <FileSpreadsheet className="mr-2 h-4 w-4" />
            Export to Sheets
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Students</p>
                <p className="text-2xl font-bold text-foreground">{totalStudents}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                <Users className="text-blue-600 dark:text-blue-400" size={24} />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Present</p>
                <p className="text-2xl font-bold text-[#2ECC71]">{presentStudents}</p>
              </div>
              <div className="w-12 h-12 bg-[#2ECC71]/10 rounded-lg flex items-center justify-center">
                <UserCheck className="text-[#2ECC71]" size={24} />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Absent</p>
                <p className="text-2xl font-bold text-destructive">{absentStudents}</p>
              </div>
              <div className="w-12 h-12 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center">
                <UserX className="text-destructive" size={24} />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Attendance Rate</p>
                <p className="text-2xl font-bold text-foreground">{attendanceRate}%</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center">
                <Clock className="text-yellow-600 dark:text-yellow-400" size={24} />
              </div>
            </div>
          </Card>
        </div>

        {/* Class Summary Card */}
        <Card className="mb-8 p-6 bg-gradient-to-r from-[#2ECC71]/10 to-[#2ECC71]/5 border-[#2ECC71]/20">
          <h2 className="text-xl font-semibold text-foreground mb-4">Class Summary</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div className="space-y-2">
              <p className="text-3xl font-bold text-foreground">{totalStudents}</p>
              <p className="text-sm text-muted-foreground">Total Enrolled</p>
            </div>
            <div className="space-y-2">
              <p className="text-3xl font-bold text-[#2ECC71]">{presentStudents}</p>
              <p className="text-sm text-muted-foreground">Present Today</p>
            </div>
            <div className="space-y-2">
              <p className="text-3xl font-bold text-destructive">{absentStudents}</p>
              <p className="text-sm text-muted-foreground">Absent Today</p>
            </div>
          </div>
        </Card>

        {/* Today's Achievements */}
        <Card className="mb-8 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-foreground flex items-center">
              <Trophy className="w-5 h-5 text-[#2ECC71] mr-2" />
              Today's Achievements
            </h2>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => {/* Navigate to achievements page */}}
            >
              View All
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg border border-orange-200 dark:border-orange-800">
              <Zap className="w-8 h-8 text-orange-500 mr-3" />
              <div>
                <p className="font-medium text-foreground">Perfect Attendance</p>
                <p className="text-sm text-muted-foreground">7 students achieved perfect week</p>
              </div>
            </div>
            <div className="flex items-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <Clock className="w-8 h-8 text-blue-500 mr-3" />
              <div>
                <p className="font-medium text-foreground">Early Birds</p>
                <p className="text-sm text-muted-foreground">5 students arrived before 9:10 AM</p>
              </div>
            </div>
            <div className="flex items-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
              <Award className="w-8 h-8 text-purple-500 mr-3" />
              <div>
                <p className="font-medium text-foreground">Class Champion</p>
                <p className="text-sm text-muted-foreground">{attendanceRate}% attendance rate today</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Student List */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-foreground">Student Attendance</h2>
            <div className="relative w-72">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={16} />
              <Input
                placeholder="Search by name or roll number..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <div className="space-y-4">
            {filteredStudents.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-muted-foreground">No students found matching your search.</p>
              </div>
            ) : (
              filteredStudents.map((student) => (
                <div key={student.id} className="flex items-center justify-between p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-[#2ECC71]/10 rounded-full flex items-center justify-center">
                      <span className="text-[#2ECC71] font-medium">
                        {student.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{student.name}</p>
                      <p className="text-sm text-muted-foreground">
                        Roll: {student.rollNumber}
                      </p>
                      {student.markedAt && (
                        <p className="text-sm text-muted-foreground">
                          Marked at {student.markedAt}
                        </p>
                      )}
                    </div>
                  </div>
                  
                  <Badge
                    variant={student.status === 'Present' ? 'default' : 'destructive'}
                    className={student.status === 'Present' ? 'bg-[#2ECC71] hover:bg-[#27AE60]' : ''}
                  >
                    {student.status}
                  </Badge>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>

      {/* Google Sheets Integration Modal */}
      {showSheetsIntegration && (
        <GoogleSheetsIntegration onClose={() => setShowSheetsIntegration(false)} />
      )}
    </div>
  );
}