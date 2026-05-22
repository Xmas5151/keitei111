import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Universities from "./pages/Universities";
import Exams from "./pages/Exams";
import Schedule from "./pages/Schedule";
import Checklist from "./pages/Checklist";
import WritingService from "./pages/WritingService";
import InterviewService from "./pages/InterviewService";
import MyProgress from "./pages/MyProgress";
import MyBookings from "./pages/MyBookings";
import MyServices from "./pages/MyServices";
import AdminDashboard from "./pages/AdminDashboard";
import AdminLogin from "./pages/AdminLogin";

function Router() {
  return (
    <Switch>
      {/* 管理员登录：账号密码登录页，独立布局 */}
      <Route path={"/admin-login"} component={AdminLogin} />
      {/* 管理员后台：账号密码保护，查看所有学员进度，独立布局 */}
      <Route path={"/admin"} component={AdminDashboard} />
      {/* 公共页面：统一 Navbar + Footer 布局 */}
      <Route>
        {() => (
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1 pt-[68px]">
              <Switch>
                <Route path={"/"} component={Home} />
                <Route path={"/universities"} component={Universities} />
                <Route path={"/exams"} component={Exams} />
                <Route path={"/schedule"} component={Schedule} />
                <Route path={"/checklist"} component={Checklist} />
                <Route path={"/writing-service"} component={WritingService} />
                <Route path={"/interview-service"} component={InterviewService} />
                <Route path={"/my-progress"} component={MyProgress} />
                <Route path={"/my-bookings"} component={MyBookings} />
                <Route path={"/my-services"} component={MyServices} />
                <Route path={"/404"} component={NotFound} />
                <Route component={NotFound} />
              </Switch>
            </main>
            <Footer />
          </div>
        )}
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
