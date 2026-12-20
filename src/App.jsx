import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Header from "./components/Header.jsx";
import TaskForm from "./components/TaskForm.jsx";
import MatrixBoard from "./components/MatrixBoard.jsx";

const queryClient = new QueryClient();

function App() {
  // Поднятое состояние: используется в Header и MatrixBoard
  const [hideCompleted, setHideCompleted] = useState(false);
  const [stats, setStats] = useState({ completed: 0, total: 0 });

  return (
    <QueryClientProvider client={queryClient}>
      <div className="app">
        <Header
          completedCount={stats.completed}
          totalCount={stats.total}
          hideCompleted={hideCompleted}
          onHideCompletedChange={setHideCompleted}
        />
        <TaskForm />
        <MatrixBoard
          hideCompleted={hideCompleted}
          onStatsChange={setStats}
        />
      </div>
    </QueryClientProvider>
  );
}

export default App;