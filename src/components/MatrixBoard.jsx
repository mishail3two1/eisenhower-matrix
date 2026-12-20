import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { getTasks } from "../api/tasksApi.js";
import QuadrantCard from "./QuadrantCard.jsx";

// Конфигурация квадрантов
export const QUADRANTS = [
  {
    id: "do",
    title: "Срочно и важно",
    subtitle: "Сделать сейчас",
    accent: "var(--color-do)",
    accentSoft: "var(--color-do-soft)",
  },
  {
    id: "plan",
    title: "Не срочно, но важно",
    subtitle: "Запланировать",
    accent: "var(--color-plan)",
    accentSoft: "var(--color-plan-soft)",
  },
  {
    id: "delegate",
    title: "Срочно, но не важно",
    subtitle: "Делегировать",
    accent: "var(--color-delegate)",
    accentSoft: "var(--color-delegate-soft)",
  },
  {
    id: "delete",
    title: "Не срочно и не важно",
    subtitle: "Удалить",
    accent: "var(--color-delete)",
    accentSoft: "var(--color-delete-soft)",
  },
];

function MatrixBoard({ hideCompleted, onStatsChange }) {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["tasks"],
    queryFn: getTasks,
  });

  // Передаём статистику наверх (в App), чтобы Header показал счётчик
  useEffect(() => {
    if (data) {
      onStatsChange({
        completed: data.filter((task) => task.completed).length,
        total: data.length,
      });
    }
  }, [data, onStatsChange]);

  if (isLoading) {
    return <p className="status">Загрузка задач...</p>;
  }

  if (isError) {
    return (
      <p className="status status--error">
        Не удалось загрузить задачи: {error.message}
      </p>
    );
  }

  const visibleTasks = hideCompleted
    ? data.filter((task) => !task.completed)
    : data;

  return (
    <div className="matrix">
      {QUADRANTS.map((q) => (
        <QuadrantCard
          key={q.id}
          title={q.title}
          subtitle={q.subtitle}
          accent={q.accent}
          accentSoft={q.accentSoft}
          quadrantOptions={QUADRANTS}
          tasks={visibleTasks.filter((task) => task.quadrant === q.id)}
        />
      ))}
    </div>
  );
}

export default MatrixBoard;