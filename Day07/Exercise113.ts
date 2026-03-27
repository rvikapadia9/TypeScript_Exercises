// Using intersection types, define Auditable = { createdAt: string; updatedAt: string } and combine it with a Task type. Write a function that creates a task and formats its timestamps into a readable display string.

type Auditable = {
    createdAt: string;
    updatedAt: string;
}

type Task = {
    id: number;
    title: string;
    completed: boolean;
}

type AuditableTask = Task & Auditable;

function createTask(task: Task): AuditableTask {
    return {
        ...task,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };
}

function formatTask(task: AuditableTask): string {
    return `${task.title} - ${task.createdAt} - ${task.updatedAt}`;
}

const task = createTask({ id: 1, title: "Task 1", completed: false });
console.log(formatTask(task));
export { createTask, formatTask }