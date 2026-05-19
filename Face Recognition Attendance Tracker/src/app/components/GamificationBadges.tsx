import React from 'react';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { Trophy, Target, Star, Zap, Calendar, Award, Clock, Users } from 'lucide-react';

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  progress: number;
  maxProgress: number;
  earned: boolean;
  category: 'punctuality' | 'attendance' | 'streak' | 'participation';
}

interface GamificationBadgesProps {
  studentName?: string;
  attendanceRate?: number;
  currentStreak?: number;
  totalDaysPresent?: number;
}

export function GamificationBadges({ 
  studentName = "You", 
  attendanceRate = 85, 
  currentStreak = 7, 
  totalDaysPresent = 42 
}: GamificationBadgesProps) {
  const achievements: Achievement[] = [
    {
      id: 'perfect-week',
      title: 'Perfect Week',
      description: 'Attend all classes for a week',
      icon: <Calendar className="w-5 h-5" />,
      progress: currentStreak >= 5 ? 5 : currentStreak,
      maxProgress: 5,
      earned: currentStreak >= 5,
      category: 'streak'
    },
    {
      id: 'early-bird',
      title: 'Early Bird',
      description: 'Be among the first 3 to check in 5 times',
      icon: <Clock className="w-5 h-5" />,
      progress: 3,
      maxProgress: 5,
      earned: false,
      category: 'punctuality'
    },
    {
      id: 'attendance-champion',
      title: 'Attendance Champion',
      description: 'Maintain 90%+ attendance',
      icon: <Trophy className="w-5 h-5" />,
      progress: attendanceRate,
      maxProgress: 90,
      earned: attendanceRate >= 90,
      category: 'attendance'
    },
    {
      id: 'streak-master',
      title: 'Streak Master',
      description: 'Attend 15 consecutive days',
      icon: <Zap className="w-5 h-5" />,
      progress: currentStreak,
      maxProgress: 15,
      earned: currentStreak >= 15,
      category: 'streak'
    },
    {
      id: 'class-regular',
      title: 'Class Regular',
      description: 'Attend 50 classes',
      icon: <Star className="w-5 h-5" />,
      progress: totalDaysPresent,
      maxProgress: 50,
      earned: totalDaysPresent >= 50,
      category: 'participation'
    },
    {
      id: 'community-hero',
      title: 'Community Hero',
      description: 'Help register 3 unknown faces',
      icon: <Users className="w-5 h-5" />,
      progress: 1,
      maxProgress: 3,
      earned: false,
      category: 'participation'
    }
  ];

  const earnedAchievements = achievements.filter(a => a.earned);
  const inProgressAchievements = achievements.filter(a => !a.earned && a.progress > 0);
  const lockedAchievements = achievements.filter(a => !a.earned && a.progress === 0);

  const getCategoryColor = (category: Achievement['category']) => {
    switch (category) {
      case 'punctuality': return 'bg-blue-500';
      case 'attendance': return 'bg-[#2ECC71]';
      case 'streak': return 'bg-orange-500';
      case 'participation': return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };

  const getCategoryBadgeColor = (category: Achievement['category']) => {
    switch (category) {
      case 'punctuality': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'attendance': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'streak': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200';
      case 'participation': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const renderAchievement = (achievement: Achievement, showProgress: boolean = true) => (
    <div key={achievement.id} className={`p-4 rounded-lg border transition-all ${
      achievement.earned 
        ? 'bg-gradient-to-r from-[#2ECC71]/10 to-[#2ECC71]/5 border-[#2ECC71]/30' 
        : 'bg-card border-border hover:border-muted-foreground/30'
    }`}>
      <div className="flex items-start space-x-3">
        <div className={`p-2 rounded-lg ${getCategoryColor(achievement.category)} ${
          achievement.earned ? 'text-white' : 'text-white/70'
        }`}>
          {achievement.icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2 mb-1">
            <h4 className={`font-medium ${achievement.earned ? 'text-foreground' : 'text-muted-foreground'}`}>
              {achievement.title}
            </h4>
            {achievement.earned && (
              <Award className="w-4 h-4 text-[#2ECC71]" />
            )}
          </div>
          <p className="text-sm text-muted-foreground mb-2">
            {achievement.description}
          </p>
          <Badge variant="outline" className={getCategoryBadgeColor(achievement.category)}>
            {achievement.category}
          </Badge>
          {showProgress && !achievement.earned && (
            <div className="mt-3">
              <div className="flex justify-between text-xs text-muted-foreground mb-1">
                <span>Progress</span>
                <span>{achievement.progress}/{achievement.maxProgress}</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div 
                  className={`h-2 rounded-full ${getCategoryColor(achievement.category)}`}
                  style={{ width: `${Math.min((achievement.progress / achievement.maxProgress) * 100, 100)}%` }}
                ></div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Summary Stats */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-foreground">Achievement Summary</h3>
          <Badge variant="outline" className="bg-[#2ECC71]/10 text-[#2ECC71] border-[#2ECC71]/30">
            {earnedAchievements.length}/{achievements.length} Earned
          </Badge>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-[#2ECC71]">{earnedAchievements.length}</div>
            <div className="text-sm text-muted-foreground">Badges Earned</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-500">{currentStreak}</div>
            <div className="text-sm text-muted-foreground">Day Streak</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-500">{attendanceRate}%</div>
            <div className="text-sm text-muted-foreground">Attendance</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-500">{totalDaysPresent}</div>
            <div className="text-sm text-muted-foreground">Days Present</div>
          </div>
        </div>
      </Card>

      {/* Earned Achievements */}
      {earnedAchievements.length > 0 && (
        <Card className="p-6">
          <h3 className="font-semibold text-foreground mb-4 flex items-center">
            <Trophy className="w-5 h-5 text-[#2ECC71] mr-2" />
            Earned Badges ({earnedAchievements.length})
          </h3>
          <div className="space-y-3">
            {earnedAchievements.map(achievement => renderAchievement(achievement, false))}
          </div>
        </Card>
      )}

      {/* In Progress Achievements */}
      {inProgressAchievements.length > 0 && (
        <Card className="p-6">
          <h3 className="font-semibold text-foreground mb-4 flex items-center">
            <Target className="w-5 h-5 text-orange-500 mr-2" />
            In Progress ({inProgressAchievements.length})
          </h3>
          <div className="space-y-3">
            {inProgressAchievements.map(achievement => renderAchievement(achievement, true))}
          </div>
        </Card>
      )}

      {/* Locked Achievements */}
      {lockedAchievements.length > 0 && (
        <Card className="p-6">
          <h3 className="font-semibold text-foreground mb-4 flex items-center">
            <Star className="w-5 h-5 text-muted-foreground mr-2" />
            Locked ({lockedAchievements.length})
          </h3>
          <div className="space-y-3">
            {lockedAchievements.map(achievement => renderAchievement(achievement, false))}
          </div>
        </Card>
      )}

      {/* Next Goals */}
      <Card className="p-6 bg-gradient-to-r from-[#2ECC71]/5 to-[#2ECC71]/10 border-[#2ECC71]/20">
        <h3 className="font-semibold text-foreground mb-4 flex items-center">
          <Target className="w-5 h-5 text-[#2ECC71] mr-2" />
          Next Goals
        </h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-background rounded-lg">
            <div>
              <p className="font-medium text-foreground">Keep your streak going!</p>
              <p className="text-sm text-muted-foreground">
                {15 - currentStreak} more days to unlock "Streak Master"
              </p>
            </div>
            <Zap className="w-5 h-5 text-orange-500" />
          </div>
          {attendanceRate < 90 && (
            <div className="flex items-center justify-between p-3 bg-background rounded-lg">
              <div>
                <p className="font-medium text-foreground">Boost your attendance</p>
                <p className="text-sm text-muted-foreground">
                  {(90 - attendanceRate).toFixed(1)}% more to unlock "Attendance Champion"
                </p>
              </div>
              <Trophy className="w-5 h-5 text-[#2ECC71]" />
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}