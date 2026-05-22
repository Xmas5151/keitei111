import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import { lazy, Suspense } from "react";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";

// Lazy load pages for better performance
const Universities = lazy(() => import("./pages/Universities"));
const ApplicationTimeline = lazy(() => import("./pages/ApplicationTimeline"));
const ExamGuide = lazy(() => import("./pages/ExamGuide"));
const ApplicationChecklist = lazy(() => import("./pages/ApplicationChecklist"));
const WritingService = lazy(() => import("./pages/WritingService"));
const InterviewCoaching = lazy(() => import("./pages/InterviewCoaching"));
const MyServices = lazy(() => import("./pages/MyServices"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));

function Router() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-screen">加载中...</div>}>
      <Switch>
        <Route path={"/"} component={Home} />
        <Route path={"/universities"} component={Universities} />
        <Route path={"/application-timeline"} component={ApplicationTimeline} />
        <Route path={"/exam-guide"} component={ExamGuide} />
        <Route path={"/application-checklist"} component={ApplicationChecklist} />
        <Route path={"/writing-service"} component={WritingService} />
        <Route path={"/interview-coaching"} component={InterviewCoaching} />
        <Route path={"/my-services"} component={MyServices} />
        <Route path={"/admin"} component={AdminDashboard} />
        <Route path={"/404"} component={NotFound} />
        {/* Final fallback route */}
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
