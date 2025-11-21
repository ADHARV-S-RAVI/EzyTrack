'use client';

import * as React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { allProjectsData, markValues, type ProjectStatus, classes } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Search, Info, Link as LinkIcon, FileText } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"

type Filter = 'all' | 'completed' | 'pending-submission' | 'pending-presentation' | 'team' | 'individual';
type Sort = 'marks-desc' | 'marks-asc' | 'submission-asc' | 'submission-desc';

export function ProjectChecklist() {
  const searchParams = useSearchParams();
  const classId = searchParams.get('class') || classes[0].id;
  
  const [data, setData] = React.useState<ProjectStatus[]>([]);
  const [filter, setFilter] = React.useState<Filter>('all');
  const [sort, setSort] = React.useState<Sort>('marks-desc');
  const [searchTerm, setSearchTerm] = React.useState('');

  React.useEffect(() => {
    const projects = allProjectsData[classId] || [];
    setData(projects);
  }, [classId]);

  const handleCheckChange = (id: string, field: keyof typeof markValues, checked: boolean) => {
    setData((prevData) =>
      prevData.map((item) => {
        if (item.id === id) {
          const newItem = { ...item, [field]: checked };
          // Recalculate total marks
          let totalMarks = 0;
          for (const key in markValues) {
            if (newItem[key as keyof typeof markValues]) {
              totalMarks += markValues[key as keyof typeof markValues];
            }
          }
          return { ...newItem, totalMarks };
        }
        return item;
      })
    );
  };

  const filteredAndSortedData = React.useMemo(() => {
    let filtered = data.filter((item) =>
      item.projectName.toLowerCase().includes(searchTerm.toLowerCase()) || item.members.toLowerCase().includes(searchTerm.toLowerCase())
    );

    switch (filter) {
      case 'completed':
        filtered = filtered.filter(
          (item) =>
            item.presentation && item.assignment && !!item.pptUrl && !!item.reportUrl
        );
        break;
      case 'pending-submission':
        filtered = filtered.filter((item) => !item.submissionTime);
        break;
      case 'pending-presentation':
        filtered = filtered.filter((item) => !item.presentation);
        break;
      case 'team':
        filtered = filtered.filter((item) => item.type === 'Team');
        break;
      case 'individual':
        filtered = filtered.filter((item) => item.type === 'Individual');
        break;
    }

    const sorted = [...filtered].sort((a, b) => {
      switch (sort) {
        case 'marks-desc':
          return b.totalMarks - a.totalMarks;
        case 'marks-asc':
          return a.totalMarks - b.totalMarks;
        case 'submission-asc':
          if (!a.submissionTime) return 1;
          if (!b.submissionTime) return -1;
          return a.submissionTime.getTime() - b.submissionTime.getTime();
        case 'submission-desc':
          if (!a.submissionTime) return 1;
          if (!b.submissionTime) return -1;
          return b.submissionTime.getTime() - a.submissionTime.getTime();
        default:
          return 0;
      }
    });

    return sorted;
  }, [data, filter, sort, searchTerm]);

  const CheckboxCell = ({ id, field }: { id: string, field: keyof ProjectStatus & keyof typeof markValues }) => {
    const item = data.find(d => d.id === id);
    if (!item) return null;
    return (
      <TableCell className="text-center">
        <Checkbox
          checked={!!item[field]}
          onCheckedChange={(checked) => handleCheckChange(id, field, !!checked)}
          aria-label={`${field} for ${item.projectName}`}
        />
      </TableCell>
    );
  }
  
  const renderTeams = () => (
      <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Project / Student</TableHead>
              <TableHead className="text-center">Presentation</TableHead>
              <TableHead className="text-center">Assignment</TableHead>
              <TableHead className="text-center">Details</TableHead>
              <TableHead className="text-right">Total Marks</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredAndSortedData.map((item) => (
              <TableRow key={item.id} className="hover:bg-muted/50">
                <TableCell>
                  <div className="font-medium">{item.projectName}</div>
                  <div className="text-sm text-muted-foreground">{item.members}</div>
                   {item.submissionTime && (
                     <div className="text-xs text-muted-foreground/80 mt-1">
                        Submitted {formatDistanceToNow(item.submissionTime, { addSuffix: true })}
                    </div>
                  )}
                </TableCell>
                <CheckboxCell id={item.id} field="presentation" />
                <CheckboxCell id={item.id} field="assignment" />
                <TableCell className="text-center">
                   <Dialog>
                       <DialogTrigger asChild>
                           <Button variant="ghost" size="icon">
                               <Info className="h-4 w-4" />
                           </Button>
                       </DialogTrigger>
                       <DialogContent>
                           <DialogHeader>
                               <DialogTitle>{item.projectName}</DialogTitle>
                               <DialogDescription>
                                   {item.type === 'Team' ? `Team: ${item.members}` : 'Individual Project'}
                               </DialogDescription>
                           </DialogHeader>
                           <div className="space-y-4">
                               <div>
                                   <h4 className="font-semibold mb-2">Project Description</h4>
                                   <p className="text-sm text-muted-foreground">{item.projectDescription}</p>
                               </div>
                               <div className="flex gap-4">
                                   {item.pptUrl && <Button variant="outline" asChild><a href={item.pptUrl} target="_blank" rel="noopener noreferrer"><FileText className="mr-2"/>View PPT</a></Button>}
                                   {item.reportUrl && <Button variant="outline" asChild><a href={item.reportUrl} target="_blank" rel="noopener noreferrer"><FileText className="mr-2"/>View Report</a></Button>}
                               </div>
                           </div>
                       </DialogContent>
                   </Dialog>
                </TableCell>
                <TableCell className="text-right">
                  <Badge variant={item.totalMarks > 25 ? 'default' : 'secondary'} className="bg-primary/20 text-primary-foreground font-semibold">
                    {item.totalMarks}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
  )

  return (
    <Card>
      <CardHeader>
          <CardTitle>Project Submissions</CardTitle>
          <CardDescription>Review and grade student projects for the selected class.</CardDescription>
      </CardHeader>
      <CardContent className="p-4">
        <div className="mb-4 flex flex-col gap-4 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Filter by project/student name..."
              className="pl-9"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Select value={filter} onValueChange={(value) => setFilter(value as Filter)}>
            <SelectTrigger className="w-full md:w-[200px]">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Projects</SelectItem>
              <SelectItem value="team">Teams</SelectItem>
              <SelectItem value="individual">Individuals</SelectItem>
              <SelectItem value="completed">All Completed</SelectItem>
              <SelectItem value="pending-submission">Pending Submission</SelectItem>
              <SelectItem value="pending-presentation">Pending Presentation</SelectItem>
            </SelectContent>
          </Select>
          <Select value={sort} onValueChange={(value) => setSort(value as Sort)}>
            <SelectTrigger className="w-full md:w-[200px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="marks-desc">Marks: High to Low</SelectItem>
              <SelectItem value="marks-asc">Marks: Low to High</SelectItem>
              <SelectItem value="submission-asc">Earliest Submission</SelectItem>
              <SelectItem value="submission-desc">Latest Submission</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="overflow-x-auto">
            {renderTeams()}
        </div>
      </CardContent>
    </Card>
  );
}
