'use client';

import { studentDashboardData } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Users,
  FileUp,
  Award,
  Clock,
  Trophy,
  Github,
  Video,
  Upload,
} from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { useEffect, useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

function CountdownTimer({ dueDate }: { dueDate: Date }) {
  const calculateTimeLeft = () => {
    const difference = +dueDate - +new Date();
    let timeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearTimeout(timer);
  });

  return (
    <div className="grid grid-cols-4 gap-2 text-center">
      <div>
        <div className="font-bold text-2xl">{timeLeft.days}</div>
        <div className="text-xs text-muted-foreground">Days</div>
      </div>
      <div>
        <div className="font-bold text-2xl">{timeLeft.hours}</div>
        <div className="text-xs text-muted-foreground">Hours</div>
      </div>
      <div>
        <div className="font-bold text-2xl">{timeLeft.minutes}</div>
        <div className="text-xs text-muted-foreground">Minutes</div>
      </div>
      <div>
        <div className="font-bold text-2xl">{timeLeft.seconds}</div>
        <div className="text-xs text-muted-foreground">Seconds</div>
      </div>
    </div>
  );
}

export default function StudentDashboardPage() {
  const { teamName, members, marks, marksMax, total, totalMax, dueDate, ranking } = studentDashboardData;

  const marksData = Object.entries(marks).map(([key, value]) => ({
    name: key.charAt(0).toUpperCase() + key.slice(1),
    value,
    max: marksMax[key as keyof typeof marksMax],
    percentage: (value / marksMax[key as keyof typeof marksMax]) * 100,
  }));

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-6">
        <Card>
            <CardHeader className="flex flex-row items-center space-x-4">
                <Clock className="w-8 h-8 text-primary" />
                <div>
                    <CardTitle className="font-headline">Project Due Timer</CardTitle>
                    <CardDescription>Time left for final report submission</CardDescription>
                </div>
            </CardHeader>
            <CardContent>
                <CountdownTimer dueDate={dueDate} />
            </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center space-x-4">
            <Award className="w-8 h-8 text-primary" />
            <div>
              <CardTitle className="font-headline">Marks Tracking</CardTitle>
              <CardDescription>Your current project grades</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {marksData.map((mark) => (
              <div key={mark.name}>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium">{mark.name}</span>
                  <span className="text-sm text-muted-foreground">
                    {mark.value}/{mark.max}
                  </span>
                </div>
                <Progress value={mark.percentage} />
              </div>
            ))}
            <Separator />
            <div className="flex justify-between font-bold">
              <span>Total</span>
              <span>{total}/{totalMax}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
            <CardHeader className="flex flex-row items-center space-x-4">
                <FileUp className="w-8 h-8 text-primary" />
                <div>
                <CardTitle className="font-headline">Project Submission</CardTitle>
                <CardDescription>Upload your project assets here</CardDescription>
                </div>
            </CardHeader>
            <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Button variant="outline" className="flex flex-col h-24 gap-2">
                    <Upload className="w-6 h-6"/> <span>Assignment</span>
                </Button>
                <Button variant="outline" className="flex flex-col h-24 gap-2">
                    <Upload className="w-6 h-6"/> <span>PPT</span>
                </Button>
                <Button variant="outline" className="flex flex-col h-24 gap-2">
                    <Github className="w-6 h-6"/> <span>GitHub Link</span>
                </Button>
                 <Button variant="outline" className="flex flex-col h-24 gap-2">
                    <Video className="w-6 h-6"/> <span>Demo Video</span>
                </Button>
            </CardContent>
            <CardFooter>
                 <Button className="w-full">Submit Final Report</Button>
            </CardFooter>
        </Card>
      </div>

      <div className="lg:col-span-1 space-y-6">
        <Card>
          <CardHeader className="flex flex-row items-center space-x-4">
            <Users className="w-8 h-8 text-primary" />
            <div>
              <CardTitle className="font-headline">Team Formation</CardTitle>
              <CardDescription>{teamName}</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm">
              {members.map((member) => (
                <li key={member} className="flex items-center">
                  {member}
                </li>
              ))}
            </ul>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full">
              Manage Team
            </Button>
          </CardFooter>
        </Card>
         <Card>
          <CardHeader className="flex flex-row items-center space-x-4">
            <Trophy className="w-8 h-8 text-primary" />
            <div>
              <CardTitle className="font-headline">Ranking System</CardTitle>
              <CardDescription>Based on submission time</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Rank</TableHead>
                        <TableHead>Team</TableHead>
                        <TableHead>Status</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {ranking.map((r) => (
                        <TableRow key={r.rank}>
                            <TableCell className="font-bold text-lg">{r.rank}</TableCell>
                            <TableCell>{r.team}</TableCell>
                            <TableCell className="text-xs text-muted-foreground">{r.submitted}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
