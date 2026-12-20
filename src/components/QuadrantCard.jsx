import TaskItem from "./TaskItem.jsx";

function QuadrantCard({
  title,
  subtitle,
  accent,
  accentSoft,
  tasks,
  quadrantOptions,
}) {
  return (
    <section
      className="quadrant"
      style={{ "--accent": accent, "--accent-soft": accentSoft }}
    >
      <div className="quadrant__header">
        <h2 className="quadrant__title">{title}</h2>
        <p className="quadrant__subtitle">{subtitle}</p>
      </div>

      {tasks.length === 0 ? (
        <p className="quadrant__empty">Задач нет</p>
      ) : (
        <ul className="quadrant__list">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              quadrantOptions={quadrantOptions}
            />
          ))}
        </ul>
      )}
    </section>
  );
}

export default QuadrantCard;