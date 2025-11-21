export type ProjectStatus = {
  id: string;
  projectName: string;
  type: 'Team' | 'Individual';
  members: string;
  presentation: boolean;
  assignment: boolean;
  pptUrl: string | null;
  reportUrl: string | null;
  projectDescription: string;
  totalMarks: number;
  submissionTime: Date | null;
};

export const markValues = {
  presentation: 10,
  assignment: 5,
  ppt: 5, // This is now just for the checkbox, not file existence
  report: 15, // This is now just for the checkbox, not file existence
};

export const classes = [
    { id: 'cse-3a-dbms', name: 'DBMS Project - CSE 3A' },
    { id: 'cse-5b-web', name: 'Web Tech - CSE 5B' },
    { id: 'ise-4-python', name: 'Python Mini Project - ISE 4' },
]

export const allProjectsData: Record<string, ProjectStatus[]> = {
    'cse-3a-dbms': [
      {
        id: '1',
        projectName: 'Team Alpha',
        type: 'Team',
        members: 'Alice, Bob',
        presentation: true,
        assignment: true,
        pptUrl: '/sample.pdf',
        reportUrl: '/sample.pdf',
        projectDescription: 'A database management system for a local library, designed to handle book inventory, member records, and lending processes efficiently.',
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
        pptUrl: '/sample.pdf',
        reportUrl: '/sample.pdf',
        projectDescription: 'An online portal for students to track their academic progress, view grades, and receive feedback from teachers.',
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
        pptUrl: null,
        reportUrl: null,
        projectDescription: 'A personal expense tracker application to help users manage their daily spending and budget.',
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
        pptUrl: null,
        reportUrl: null,
        projectDescription: 'A mobile app for local event discovery, allowing users to find and RSVP to events happening in their city.',
        totalMarks: 20,
        submissionTime: null,
      },
    ],
    'cse-5b-web': [
        {
            id: '5',
            projectName: 'Web Wizards',
            type: 'Team',
            members: 'Frank, George',
            presentation: true,
            assignment: true,
            pptUrl: '/sample.pdf',
            reportUrl: null,
            projectDescription: 'A modern e-commerce website for selling handmade crafts, featuring a secure payment gateway and order management system.',
            totalMarks: 25,
            submissionTime: new Date('2023-11-15T11:00:00Z'),
        },
        {
            id: '6',
            projectName: 'Helen',
            type: 'Individual',
            members: 'Helen',
            presentation: false,
            assignment: false,
            pptUrl: null,
            reportUrl: null,
            projectDescription: 'A portfolio website to showcase personal projects and skills.',
            totalMarks: 0,
            submissionTime: null,
        }
    ],
    'ise-4-python': [
         {
            id: '7',
            projectName: 'Python Pros',
            type: 'Team',
            members: 'Ivy, Jack',
            presentation: true,
            assignment: true,
            pptUrl: '/sample.pdf',
            reportUrl: '/sample.pdf',
            projectDescription: 'A data analysis tool using Python to visualize and interpret large datasets from a CSV file.',
            totalMarks: 40,
            submissionTime: new Date('2023-11-20T18:00:00Z'),
        },
    ]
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
