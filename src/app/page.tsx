import { TaskManager } from '@/components/TaskManager';

export default function Home() {
  return (
    <main style={{ flex: 1, display: 'flex', minHeight: 0 }}>
      <TaskManager />
    </main>
  );
}
