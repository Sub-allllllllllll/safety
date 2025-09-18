import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Users, 
  TrendingUp, 
  Award, 
  AlertCircle, 
  BookOpen, 
  BarChart3,
  Download,
  Settings,
  Calendar,
  Target
} from "lucide-react";

interface TeacherDashboardProps {
  schoolName: string;
  teacherName: string;
}

export default function TeacherDashboard({ schoolName, teacherName }: TeacherDashboardProps) {
  // todo: remove mock data functionality
  const schoolStats = {
    totalStudents: 450,
    activeStudents: 380,
    completedDrills: 125,
    averageScore: 78,
    preparednessScore: 85
  };

  const mockLeaderboard = [
    { name: "Rajesh Kumar", class: "Class 8A", points: 1250, level: 5, badges: 8 },
    { name: "Priya Sharma", class: "Class 7B", points: 1180, level: 5, badges: 7 },
    { name: "Arjun Patel", class: "Class 9A", points: 1120, level: 4, badges: 6 },
    { name: "Sneha Reddy", class: "Class 8B", points: 1050, level: 4, badges: 6 },
    { name: "Vikram Singh", class: "Class 7A", points: 980, level: 4, badges: 5 }
  ];

  const mockClassProgress = [
    { class: "Class 6A", students: 35, completed: 32, avgScore: 85, color: "bg-green-500" },
    { class: "Class 6B", students: 38, completed: 35, avgScore: 82, color: "bg-green-400" },
    { class: "Class 7A", students: 42, completed: 38, avgScore: 79, color: "bg-yellow-500" },
    { class: "Class 7B", students: 40, completed: 33, avgScore: 76, color: "bg-yellow-400" },
    { class: "Class 8A", students: 45, completed: 30, avgScore: 74, color: "bg-orange-500" },
    { class: "Class 8B", students: 41, completed: 28, avgScore: 71, color: "bg-red-500" }
  ];

  const mockRecentActivity = [
    { student: "Asha Gupta", action: "Completed Earthquake Drill", points: 200, time: "2 hours ago" },
    { student: "Rohit Mehra", action: "Earned Fire Safety Badge", points: 150, time: "3 hours ago" },
    { student: "Kavya Joshi", action: "Unlocked Safety Kit Reward", points: 1000, time: "1 day ago" },
    { student: "Dev Agarwal", action: "Completed Flood Response Quiz", points: 180, time: "1 day ago" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-green-50 dark:from-purple-950 dark:via-blue-950 dark:to-green-950 p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-display font-bold text-gray-900 dark:text-gray-100 mb-2">
            Teacher Dashboard 👩‍🏫
          </h1>
          <div className="space-y-1">
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Welcome back, {teacherName}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-500">
              {schoolName} • Disaster Preparedness Monitoring
            </p>
          </div>
        </div>

        {/* Key Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          <Card className="text-center hover-elevate">
            <CardContent className="p-6">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full mb-4">
                <Users className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="text-2xl font-display font-bold text-gray-900 dark:text-gray-100" data-testid="text-total-students">
                {schoolStats.totalStudents}
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Students</p>
            </CardContent>
          </Card>

          <Card className="text-center hover-elevate">
            <CardContent className="p-6">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full mb-4">
                <TrendingUp className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
              <div className="text-2xl font-display font-bold text-gray-900 dark:text-gray-100" data-testid="text-active-students">
                {schoolStats.activeStudents}
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Active This Week</p>
            </CardContent>
          </Card>

          <Card className="text-center hover-elevate">
            <CardContent className="p-6">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-full mb-4">
                <BookOpen className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div className="text-2xl font-display font-bold text-gray-900 dark:text-gray-100" data-testid="text-completed-drills">
                {schoolStats.completedDrills}
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Drills Completed</p>
            </CardContent>
          </Card>

          <Card className="text-center hover-elevate">
            <CardContent className="p-6">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-yellow-100 dark:bg-yellow-900 rounded-full mb-4">
                <Target className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
              </div>
              <div className="text-2xl font-display font-bold text-gray-900 dark:text-gray-100" data-testid="text-average-score">
                {schoolStats.averageScore}%
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Average Score</p>
            </CardContent>
          </Card>

          <Card className="text-center hover-elevate">
            <CardContent className="p-6">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-red-100 dark:bg-red-900 rounded-full mb-4">
                <Award className="h-6 w-6 text-red-600 dark:text-red-400" />
              </div>
              <div className="text-2xl font-display font-bold text-gray-900 dark:text-gray-100" data-testid="text-preparedness-score">
                {schoolStats.preparednessScore}%
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Preparedness</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* School Preparedness Overview */}
            <Card className="hover-elevate">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-display">
                  <BarChart3 className="h-5 w-5 text-blue-500" />
                  School Preparedness Overview
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">Overall Preparedness</span>
                        <span className="text-sm text-gray-600 dark:text-gray-400">{schoolStats.preparednessScore}%</span>
                      </div>
                      <Progress value={schoolStats.preparednessScore} className="h-3" />
                    </div>
                    
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">Student Participation</span>
                        <span className="text-sm text-gray-600 dark:text-gray-400">84%</span>
                      </div>
                      <Progress value={84} className="h-3" />
                    </div>
                    
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">Safety Knowledge</span>
                        <span className="text-sm text-gray-600 dark:text-gray-400">78%</span>
                      </div>
                      <Progress value={78} className="h-3" />
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950 rounded-lg p-6">
                    <div className="text-center">
                      <div className="text-3xl font-display font-bold text-blue-600 dark:text-blue-400 mb-2">
                        A+
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">School Safety Grade</p>
                      <Badge className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200">
                        Excellent Progress
                      </Badge>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  <Button variant="outline" size="sm" className="hover-elevate" data-testid="button-export-report">
                    <Download className="h-4 w-4 mr-2" />
                    Export Report
                  </Button>
                  <Button variant="outline" size="sm" className="hover-elevate" data-testid="button-schedule-drill">
                    <Calendar className="h-4 w-4 mr-2" />
                    Schedule Drill
                  </Button>
                  <Button variant="outline" size="sm" className="hover-elevate" data-testid="button-settings">
                    <Settings className="h-4 w-4 mr-2" />
                    Settings
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Class Progress */}
            <Card className="hover-elevate">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-display">
                  <Users className="h-5 w-5 text-green-500" />
                  Class-wise Progress
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockClassProgress.map((classData, index) => (
                    <div key={index} className="flex items-center justify-between p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover-elevate">
                      <div className="flex items-center gap-4">
                        <div className={`w-4 h-4 rounded-full ${classData.color}`}></div>
                        <div>
                          <h4 className="font-medium text-gray-900 dark:text-gray-100">{classData.class}</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {classData.completed}/{classData.students} students completed • Avg: {classData.avgScore}%
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Progress value={(classData.completed / classData.students) * 100} className="w-20 h-2" />
                        <Badge variant={classData.avgScore >= 80 ? "default" : "secondary"} className="text-xs">
                          {Math.round((classData.completed / classData.students) * 100)}%
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Top Performers */}
            <Card className="hover-elevate">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-display text-lg">
                  <Award className="h-5 w-5 text-yellow-500" />
                  Top Performers
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {mockLeaderboard.map((student, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-900 hover-elevate">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${
                      index === 0 ? 'bg-yellow-500' : 
                      index === 1 ? 'bg-gray-400' :
                      index === 2 ? 'bg-orange-600' : 'bg-blue-500'
                    }`}>
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-sm text-gray-900 dark:text-gray-100">{student.name}</p>
                      <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
                        <span>{student.class}</span>
                        <span>•</span>
                        <span>{student.points} pts</span>
                        <span>•</span>
                        <span>L{student.level}</span>
                      </div>
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-500">
                      {student.badges} badges
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="hover-elevate">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-display text-lg">
                  <AlertCircle className="h-5 w-5 text-purple-500" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {mockRecentActivity.map((activity, index) => (
                  <div key={index} className="p-3 rounded-lg border border-gray-200 dark:border-gray-700 hover-elevate">
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <div className="flex-1">
                        <p className="font-medium text-sm text-gray-900 dark:text-gray-100">
                          {activity.student}
                        </p>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
                          {activity.action}
                        </p>
                        <div className="flex items-center justify-between">
                          <Badge variant="secondary" className="text-xs">
                            +{activity.points} points
                          </Badge>
                          <span className="text-xs text-gray-500 dark:text-gray-500">
                            {activity.time}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="hover-elevate">
              <CardHeader>
                <CardTitle className="font-display text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start hover-elevate" data-testid="button-create-assignment">
                  📝 Create Assignment
                </Button>
                <Button variant="outline" className="w-full justify-start hover-elevate" data-testid="button-send-announcement">
                  📢 Send Announcement
                </Button>
                <Button variant="outline" className="w-full justify-start hover-elevate" data-testid="button-parent-reports">
                  👨‍👩‍👧‍👦 Parent Reports
                </Button>
                <Button variant="outline" className="w-full justify-start hover-elevate" data-testid="button-safety-resources">
                  🛡️ Safety Resources
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}