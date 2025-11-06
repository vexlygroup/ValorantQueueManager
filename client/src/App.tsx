import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Login from "@/pages/Login";
import ProfileSetup from "@/pages/ProfileSetup";
import Queue from "@/pages/Queue";
import TeamLobby from "@/pages/TeamLobby";
import PreGame from "@/pages/PreGame";
import Evaluation from "@/pages/Evaluation";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Login} />
      <Route path="/setup" component={ProfileSetup} />
      <Route path="/queue" component={Queue} />
      <Route path="/team/:id" component={TeamLobby} />
      <Route path="/pregame/:id" component={PreGame} />
      <Route path="/evaluation/:id" component={Evaluation} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
