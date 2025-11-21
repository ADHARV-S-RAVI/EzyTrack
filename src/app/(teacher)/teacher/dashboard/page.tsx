'use client';

import { Suspense } from 'react';
import { ProjectChecklist } from './components/project-checklist';

function ProjectChecklistLoader() {
    return <ProjectChecklist />;
}

export default function TeacherDashboardPage() {
  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <ProjectChecklistLoader />
      </Suspense>
    </div>
  );
}
