import { GanttChart } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 flex items-center">
          <GanttChart className="h-6 w-6 mr-2 text-primary" />
          <span className="font-bold">DevOps Metrics Hub</span>
        </div>
      </div>
    </header>
  );
}
