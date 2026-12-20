import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateTask, deleteTask } from "../api/tasksApi.js";

function TaskItem({ task, quadrantOptions }) {
  const queryClient = useQueryClient();

  const updateMutation = useMutation({
    mutationFn: ({ id, changes }) => updateTask(id, changes),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });

  const isBusy = updateMutation.isPending || deleteMutation.isPending;

  return (
    <li className={`task ${task.completed ? "task--completed" : ""}`}>
      <input
        className="task__checkbox"
        type="checkbox"
        checked={task.completed}
        disabled={isBusy}
        onChange={() =>
          updateMutation.mutate({
            id: task.id,
            changes: { completed: !task.completed },
          })
        }
        aria-label="Отметить выполненной"
      />

      <span className="task__title">{task.title}</span>

      <select
        className="task__select"
        value={task.quadrant}
        disabled={isBusy}
        onChange={(e) =>
          updateMutation.mutate({
            id: task.id,
            changes: { quadrant: e.target.value },
          })
        }
        aria-label="Перенести в другой квадрант"
      >
        {quadrantOptions.map((q) => (
          <option key={q.id} value={q.id}>
            {q.subtitle}
          </option>
        ))}
      </select>

      <button
        className="btn btn--danger"
        type="button"
        disabled={isBusy}
        onClick={() => deleteMutation.mutate(task.id)}
        aria-label="Удалить задачу"
      >
        ✕
      </button>
    </li>
  );
}

export default TaskItem;