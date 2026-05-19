import { useState } from 'react';
import { Upload, UserPlus, Camera, Trash2, Edit } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card } from './ui/card';
import { Badge } from './ui/badge';

interface Student {
  id: number;
  name: string;
  rollNumber: string;
  photo: string | null;
  enrolledAt: string;
}

// Mock enrolled students
const initialStudents: Student[] = [
  { id: 1, name: 'Emma Johnson', rollNumber: 'STU001', photo: null, enrolledAt: '2025-09-01' },
  { id: 2, name: 'Michael Chen', rollNumber: 'STU002', photo: null, enrolledAt: '2025-09-01' },
  { id: 3, name: 'Sarah Williams', rollNumber: 'STU003', photo: null, enrolledAt: '2025-09-02' },
];

export function StudentEnrollment() {
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [newStudentName, setNewStudentName] = useState('');
  const [newStudentRollNumber, setNewStudentRollNumber] = useState('');
  const [selectedPhoto, setSelectedPhoto] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handlePhotoSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedPhoto(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const handleAddStudent = () => {
    if (!newStudentName.trim() || !newStudentRollNumber.trim()) return;

    // Check if roll number already exists
    if (students.some(student => student.rollNumber === newStudentRollNumber.trim())) {
      alert('Roll number already exists. Please use a unique roll number.');
      return;
    }

    const newStudent: Student = {
      id: Date.now(),
      name: newStudentName.trim(),
      rollNumber: newStudentRollNumber.trim(),
      photo: previewUrl,
      enrolledAt: new Date().toISOString().split('T')[0],
    };

    setStudents([...students, newStudent]);
    setNewStudentName('');
    setNewStudentRollNumber('');
    setSelectedPhoto(null);
    setPreviewUrl(null);
  };

  const handleRemoveStudent = (id: number) => {
    setStudents(students.filter(student => student.id !== id));
  };

  const clearPhoto = () => {
    setSelectedPhoto(null);
    setPreviewUrl(null);
  };

  return (
    <div className="min-h-screen bg-background p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Student Enrollment</h1>
          <p className="text-muted-foreground">Add and manage student profiles for face recognition</p>
        </div>

        {/* Add New Student Form */}
        <Card className="p-6 mb-8">
          <h2 className="text-xl font-semibold text-foreground mb-6">Enroll New Student</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Photo Upload */}
            <div>
              <Label className="text-base font-medium mb-4 block">Student Photo</Label>
              <div className="space-y-4">
                <div className="w-48 h-48 mx-auto border-2 border-dashed border-muted-foreground rounded-lg flex items-center justify-center bg-muted/20 overflow-hidden">
                  {previewUrl ? (
                    <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
                  ) : (
                    <div className="text-center">
                      <Camera className="mx-auto text-muted-foreground mb-2" size={48} />
                      <p className="text-sm text-muted-foreground">Upload student photo</p>
                    </div>
                  )}
                </div>
                
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => document.getElementById('photo-upload')?.click()}
                  >
                    <Upload size={16} className="mr-2" />
                    Choose Photo
                  </Button>
                  {previewUrl && (
                    <Button variant="ghost" onClick={clearPhoto}>
                      <Trash2 size={16} />
                    </Button>
                  )}
                </div>
                
                <input
                  id="photo-upload"
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoSelect}
                  className="hidden"
                />
                <p className="text-xs text-muted-foreground text-center">
                  Recommended: Clear, front-facing photo for better recognition accuracy
                </p>
              </div>
            </div>

            {/* Student Details */}
            <div>
              <div className="space-y-6">
                <div>
                  <Label htmlFor="student-name" className="text-base font-medium mb-2 block">
                    Student Name
                  </Label>
                  <Input
                    id="student-name"
                    placeholder="Enter full name"
                    value={newStudentName}
                    onChange={(e) => setNewStudentName(e.target.value)}
                    className="text-base"
                  />
                </div>

                <div>
                  <Label htmlFor="roll-number" className="text-base font-medium mb-2 block">
                    Roll Number / Registration ID
                  </Label>
                  <Input
                    id="roll-number"
                    placeholder="e.g., STU001, REG2025001"
                    value={newStudentRollNumber}
                    onChange={(e) => setNewStudentRollNumber(e.target.value)}
                    className="text-base"
                  />
                </div>

                <div className="bg-muted/30 p-4 rounded-lg">
                  <h3 className="font-medium text-foreground mb-2">Enrollment Tips</h3>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Use a clear, front-facing photo</li>
                    <li>• Ensure good lighting</li>
                    <li>• Student should look directly at camera</li>
                    <li>• Avoid shadows on the face</li>
                  </ul>
                </div>

                <Button
                  onClick={handleAddStudent}
                  disabled={!newStudentName.trim() || !newStudentRollNumber.trim()}
                  className="w-full bg-[#2ECC71] hover:bg-[#27AE60] text-white"
                  size="lg"
                >
                  <UserPlus size={18} className="mr-2" />
                  Enroll Student
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Enrolled Students List */}
        <Card className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-foreground">Enrolled Students</h2>
            <Badge variant="secondary" className="text-sm">
              {students.length} Students
            </Badge>
          </div>

          {students.length === 0 ? (
            <div className="text-center py-12">
              <UserPlus className="mx-auto text-muted-foreground mb-4" size={48} />
              <p className="text-muted-foreground">No students enrolled yet</p>
            </div>
          ) : (
            <div className="grid gap-4">
              {students.map((student) => (
                <div key={student.id} className="flex items-center gap-4 p-4 rounded-lg bg-muted/20 hover:bg-muted/40 transition-colors">
                  <div className="w-16 h-16 rounded-full overflow-hidden bg-[#2ECC71]/10 flex items-center justify-center flex-shrink-0">
                    {student.photo ? (
                      <img src={student.photo} alt={student.name} className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-[#2ECC71] font-medium text-lg">
                        {student.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    )}
                  </div>

                  <div className="flex-1">
                    <h3 className="font-medium text-foreground">{student.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      Roll: {student.rollNumber}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Enrolled: {new Date(student.enrolledAt).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <Badge variant={student.photo ? 'default' : 'secondary'} className={student.photo ? 'bg-[#2ECC71] hover:bg-[#27AE60]' : ''}>
                      {student.photo ? 'Photo Added' : 'No Photo'}
                    </Badge>
                    
                    <Button variant="ghost" size="sm">
                      <Edit size={16} />
                    </Button>
                    
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => handleRemoveStudent(student.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}