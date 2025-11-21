export type ProjectStatus = {
  id: string;
  projectName: string;
  type: 'Team' | 'Individual';
  members: string;
  presentation: boolean;
  assignment: boolean;
  ppt: boolean;
  report: boolean;
  projectSubmission: boolean;
  totalMarks: number;
  submissionTime: Date | null;
};

export const projectData: ProjectStatus[] = [
  {
    id: '1',
    projectName: 'Team Alpha',
    type: 'Team',
    members: 'Alice, Bob',
    presentation: true,
    assignment: true,
    ppt: false,
    report: true,
    projectSubmission: true,
    totalMarks: 30,
    submissionTime: new Date('2023-10-26T10:00:00Z'),
  },
  {
    id: '2',
    projectName: 'Team Beta',
    type: 'Team',
    members: 'Charlie, Diana',
    presentation: true,
    assignment: true,
    ppt: true,
    report: true,
    projectSubmission: true,
    totalMarks: 40,
    submissionTime: new Date('2023-10-25T14:30:00Z'),
  },
  {
    id: '3',
    projectName: 'Eve',
    type: 'Individual',
    members: 'Eve',
    presentation: false,
    assignment: true,
    ppt: false,
    report: false,
    projectSubmission: false,
    totalMarks: 5,
    submissionTime: null,
  },
    {
    id: '4',
    projectName: 'Team Delta',
    type: 'Team',
    members: 'Grace, Heidi',
    presentation: true,
    assignment: true,
    ppt: true,
    report: false,
    projectSubmission: false,
    totalMarks: 20,
    submissionTime: null,
  },
    {
    id: '5',
    projectName: 'Team Epsilon',
    type: 'Team',
    members: 'Ivan, Judy',
    presentation: true,
    assignment: true,
    ppt: true,
    report: true,
    projectSubmission: true,
    totalMarks: 40,
    submissionTime: new Date('2023-10-28T09:00:00Z'),
  },
  {
    id: '6',
    projectName: 'Frank',
    type: 'Individual',
    members: 'Frank',
    presentation: true,
    assignment: false,
    ppt: true,
    report: false,
    projectSubmission: true,
    totalMarks: 15,
    submissionTime: new Date('2023-10-27T11:00:00Z'),
  },
];

export const markValues = {
  presentation: 10,
  assignment: 5,
  ppt: 5,
  report: 15,
  projectSubmission: 5,
};

export const studentDashboardData = {
    teamName: 'Team Beta',
    members: ['Charlie (Leader)', 'Diana'],
    marks: {
        presentation: 10,
        assignment: 4,
        ppt: 3,
        report: 12,
    },
    marksMax: {
        presentation: 10,
        assignment: 5,
        ppt: 5,
        report: 15,
    },
    total: 29,
    totalMax: 35,
    dueDate: new Date(new Date().getTime() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
    ranking: [
        { rank: 1, team: 'Team Alpha', submitted: '2 days early' },
        { rank: 2, team: 'Team Beta', submitted: '1 day early' },
        { rank: 3, team: 'Team Epsilon', submitted: 'On time' },
    ]
};
