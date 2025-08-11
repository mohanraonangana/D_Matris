import { GanttChart } from 'lucide-react';
import { Button } from './ui/button';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 flex items-center">
          <a href="#project-title" className="flex items-center gap-2">
            <GanttChart className="h-6 w-6 text-primary" />
            <span className="font-bold text-lg">DevOps Metrics Hub</span>
          </a>
        </div>
        <nav className="flex-1 hidden md:flex items-center justify-end space-x-6">
          <a href="#abstract" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            Abstract
          </a>
          <a href="#technologies" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            Technologies
          </a>
          <a href="#results" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            Results
          </a>
          <a href="#challenges" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            Challenges
          </a>
        </nav>
      </div>
    </header>
  );
}
