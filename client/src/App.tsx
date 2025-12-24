import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Submissions from "./pages/Submissions";
import SubmissionDetail from "./pages/SubmissionDetail";
import MySubmissions from "./pages/MySubmissions";
import Awards from "./pages/Awards";
import Support from "./pages/Support";
import HonorWall from "./pages/HonorWall";

function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path="/register" component={Register} />
      <Route path="/submissions" component={Submissions} />
      <Route path="/submission/:id" component={SubmissionDetail} />
      <Route path="/my-submissions" component={MySubmissions} />
      <Route path="/awards" component={Awards} />
      <Route path={"/support"} component={Support} />
      <Route path={"/honor-wall"} component={HonorWall} />
      <Route path={"/404"} component={NotFound} />     {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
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
