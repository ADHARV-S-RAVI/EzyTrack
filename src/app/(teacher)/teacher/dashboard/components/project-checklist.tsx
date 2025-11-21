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
import { projectData, markValues, type ProjectStatus } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Search } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

type Filter = 'all' | 'completed' | 'pending-submission' | 'pending-presentation' | 'team' | 'individual';
type Sort = 'marks-desc' | 'marks-asc' | 'submission-asc' | 'submission-desc';

export function ProjectChecklist() {
  const [data, setData] = React.useState<ProjectStatus[]>(projectData);
  const [filter, setFilter] = React.useState<Filter>('all');
  const [sort, setSort] = React.useState<Sort>('marks-desc');
  const [searchTerm, setSearchTerm] = React.useState('');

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
      item.projectName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    switch (filter) {
      case 'completed':
        filtered = filtered.filter(
          (item) =>
            item.presentation && item.assignment && item.ppt && item.report && item.projectSubmission
        );
        break;
      case 'pending-submission':
        filtered = filtered.filter((item) => !item.projectSubmission);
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

  return (
    <Card>
      <CardContent className="p-4">
        <div className="mb-4 flex flex-col gap-4 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Filter by project/student..."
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
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Project / Student</TableHead>
                  <TableHead className="text-center">Presentation</TableHead>
                  <TableHead className="text-center">Assignment</TableHead>
                  <TableHead className="text-center">PPT</TableHead>
                  <TableHead className="text-center">Report</TableHead>
                  <TableHead className="text-center">Submission</TableHead>
                  <TableHead className="text-right">Total Marks</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAndSortedData.map((item) => (
                  <TableRow key={item.id} className="hover:bg-muted/50">
                    <TableCell>
                      <div className="font-medium">{item.projectName}</div>
                      <div className="text-sm text-muted-foreground">{item.type === 'Team' ? item.members : 'Individual Project'}</div>
                      {item.submissionTime && (
                         <div className="text-xs text-muted-foreground/80 mt-1">
                            Submitted {formatDistanceToNow(item.submissionTime, { addSuffix: true })}
                        </div>
                      )}
                    </TableCell>
                    <CheckboxCell id={item.id} field="presentation" />
                    <CheckboxCell id={item.id} field="assignment" />
                    <CheckboxCell id={item.id} field="ppt" />
                    <CheckboxCell id={item.id} field="report" />
                    <CheckboxCell id={item.id} field="projectSubmission" />
                    <TableCell className="text-right">
                      <Badge variant={item.totalMarks > 25 ? 'default' : 'secondary'} className="bg-primary/20 text-primary-foreground font-semibold">
                        {item.totalMarks}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
        </div>
      </CardContent>
    </Card>
  );
}
