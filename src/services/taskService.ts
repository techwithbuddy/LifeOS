
import { supabase } from './supabaseConfig';
import type { Task, TaskCategory, TaskPriority } from '@/src/types';

interface CreateTaskInput {
    title: string;
    notes?: string;
    category: TaskCategory;
    priority: TaskPriority;
    dueLabel?: string;
    isToday: boolean;
}

// Convert Supabase database rows into LifeOS Task objects.
function mapTask(row: any): Task {
    return {
        id: row.id,
        title: row.title,
        notes: row.description ?? undefined,
        category: row.category as TaskCategory,
        priority: row.priority as TaskPriority,
        dueLabel: row.due_label,
        isToday: row.is_today,
        completed: row.status === 'completed',
    };
}

// Fetch tasks belonging to the authenticated user.
export async function fetchTasks(userId: string): Promise<Task[]> {
    const { data, error } = await supabase
        .from('tasks')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

    if (error) throw error;

    return (data ?? []).map(mapTask);
}

// Create a new task.
export async function createTask(
    userId: string,
    input: CreateTaskInput
): Promise<Task> {
    const { data, error } = await supabase
        .from('tasks')
        .insert({
            user_id: userId,
            title: input.title.trim(),
            description: input.notes?.trim() || null,
            category: input.category,
            priority: input.priority,
            status: 'pending',
            due_label: input.dueLabel?.trim() || 'Today',
            is_today: input.isToday,
        })
        .select()
        .single();

    if (error) {
        console.error('SUPABASE TASK INSERT ERROR:', error);
        throw error;
    }

    console.log('TASK SAVED SUCCESSFULLY:', data);

    return mapTask(data);
}

// Update task completion status.
export async function updateTaskStatus(
    userId: string,
    taskId: string,
    completed: boolean
): Promise<void> {
    const { error } = await supabase
        .from('tasks')
        .update({
            status: completed ? 'completed' : 'pending',
            updated_at: new Date().toISOString(),
        })
        .eq('id', taskId)
        .eq('user_id', userId);

    if (error) throw error;
}

// Delete a task.
export async function removeTask(
    userId: string,
    taskId: string
): Promise<void> {
    const { error } = await supabase
        .from('tasks')
        .delete()
        .eq('id', taskId)
        .eq('user_id', userId);

    if (error) throw error;
}
