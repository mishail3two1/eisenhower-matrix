import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createTask } from "../api/tasksApi.js";
import { QUADRANTS } from "./MatrixBoard.jsx";

function TaskForm() {
  const queryClient = useQueryClient();
  const [title, setTitle] = useState("");
  const [quadrant, setQuadrant] = useState("do");

  const createMutation = useMutation({
    mutationFn: createTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      setTitle("");
    },
  });

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return; // пустые названия не добавляем
    createMutation.mutate({ title: trimmed, quadrant });
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        className="task-form__input"
        type="text"
        placeholder="Название новой задачи"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <select
        className="task-form__select"
        value={quadrant}
        onChange={(e) => setQuadrant(e.target.value)}
      >
        {QUADRANTS.map((q) => (
          <option key={q.id} value={q.id}>
            {q.title} — {q.subtitle}
          </option>
        ))}
      </select>
      <button
        className="btn btn--primary"
        type="submit"
        disabled={createMutation.isPending}
      >
        {createMutation.isPending ? "Добавление..." : "Добавить"}
      </button>
    </form>
  );
}

export default TaskForm;