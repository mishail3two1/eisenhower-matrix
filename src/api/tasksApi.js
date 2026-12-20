const STORAGE_KEY = "eisenhower-tasks";

const SEED_TASKS = [
  {
    id: crypto.randomUUID(),
    title: "Сдать лабораторную работу",
    quadrant: "do",
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: crypto.randomUUID(),
    title: "Выучить React Query",
    quadrant: "plan",
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: crypto.randomUUID(),
    title: "Ответить на сообщения в чате группы",
    quadrant: "delegate",
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: crypto.randomUUID(),
    title: "Бесцельно листать ленту новостей",
    quadrant: "delete",
    completed: false,
    createdAt: new Date().toISOString(),
  },
];

function readTasks() {
  const raw = localStorage.getItem(STORAGE_KEY);

  // Первый запуск: хранилище пустое — предзаполняем тестовыми задачами
  if (raw === null) {
    writeTasks(SEED_TASKS);
    return SEED_TASKS;
  }

  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function writeTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// Имитация сетевой задержки 200-300 мс
function simulateRequest(action) {
  const delay = 200 + Math.floor(Math.random() * 101);
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        resolve(action());
      } catch (error) {
        reject(error);
      }
    }, delay);
  });
}

export function getTasks() {
  return simulateRequest(() => readTasks());
}

export function createTask({ title, quadrant }) {
  return simulateRequest(() => {
    const tasks = readTasks();
    const newTask = {
      id: crypto.randomUUID(),
      title,
      quadrant,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    writeTasks([...tasks, newTask]);
    return newTask;
  });
}

export function updateTask(id, changes) {
  return simulateRequest(() => {
    const tasks = readTasks();
    let updated = null;
    const next = tasks.map((task) => {
      if (task.id === id) {
        updated = { ...task, ...changes };
        return updated;
      }
      return task;
    });
    if (!updated) {
      throw new Error("Задача не найдена");
    }
    writeTasks(next);
    return updated;
  });
}

export function deleteTask(id) {
  return simulateRequest(() => {
    const tasks = readTasks();
    writeTasks(tasks.filter((task) => task.id !== id));
    return id;
  });
}