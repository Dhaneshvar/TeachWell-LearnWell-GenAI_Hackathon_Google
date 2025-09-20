'use client';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Award, BookCheck, Zap } from 'lucide-react';
import React, { useState, useEffect } from 'react';

type ProgressRingProps = {
  percentage: number;
};

const ProgressRing: React.FC<ProgressRingProps> = ({ percentage }) => {
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const [offset, setOffset] = useState(circumference);

  useEffect(() => {
    const progressOffset = circumference - (percentage / 100) * circumference;
    setOffset(progressOffset);
  }, [percentage, circumference]);

  return (
    <div className="relative flex items-center justify-center">
      <svg width="120" height="120" viewBox="0 0 120 120">
        <circle
          className="text-secondary/50"
          stroke="currentColor"
          strokeWidth="10"
          fill="transparent"
          r={radius}
          cx="60"
          cy="60"
        />
        <circle
          className="text-primary"
          stroke="currentColor"
          strokeWidth="10"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          fill="transparent"
          r={radius}
          cx="60"
          cy="60"
          transform="rotate(-90 60 60)"
          style={{ transition: 'stroke-dashoffset 0.5s ease-out' }}
        />
      </svg>
      <span className="absolute text-2xl font-condensed font-bold text-primary-foreground">
        {`${percentage}%`}
      </span>
    </div>
  );
};


export function StudentProgress() {
  const [courseCompletion, setCourseCompletion] = useState(0);

  useEffect(() => {
    // Simulate progress loading
    const timer = setTimeout(() => setCourseCompletion(72), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Your Progress</CardTitle>
        <CardDescription>Keep up the great work!</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-6">
        <ProgressRing percentage={courseCompletion} />
        <div className="text-center">
          <p className="font-condensed text-4xl font-bold">4</p>
          <p className="text-sm text-muted-foreground">Stories Completed</p>
        </div>
        <div className="text-center">
          <p className="font-condensed text-4xl font-bold">12 Days</p>
          <p className="text-sm text-muted-foreground">Activity Streak</p>
        </div>
        <div className="w-full">
          <h4 className="text-sm font-semibold mb-3 text-center">Badges Earned</h4>
          <div className="flex justify-center flex-wrap gap-2">
            <Badge variant="secondary" className="px-3 py-1 text-sm bg-accent text-accent-foreground">
              <BookCheck className="mr-1 h-4 w-4" />
              Bookworm
            </Badge>
            <Badge variant="secondary" className="px-3 py-1 text-sm bg-accent text-accent-foreground">
              <Award className="mr-1 h-4 w-4" />
              Quiz Master
            </Badge>
            <Badge variant="secondary" className="px-3 py-1 text-sm bg-accent text-accent-foreground">
              <Zap className="mr-1 h-4 w-4" />
              Streak King
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
