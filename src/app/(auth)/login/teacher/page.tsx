import { AuthFormTeacher } from '@/components/auth/auth-form-teacher';
import { Suspense } from 'react';

export default function TeacherAuthPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AuthFormTeacher />
    </Suspense>
  );
}
