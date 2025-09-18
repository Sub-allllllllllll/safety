import StudentDashboard from '../StudentDashboard';

export default function StudentDashboardExample() {
  return (
    <StudentDashboard 
      studentName="Alex"
      points={750}
      level={3}
      progress={65}
      badges={4}
      onStartTraining={() => console.log('Starting training module')}
    />
  );
}