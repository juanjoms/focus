"use client";

import { useState, useEffect } from 'react';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors, DragEndEvent, DragStartEvent, DragOverEvent, useDroppable, DragOverlay } from '@dnd-kit/core';
import { SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable';
import { Plus, Sun, Moon, GripVertical, Check, Trash2, Inbox, ListTodo } from 'lucide-react';
import clsx from 'clsx';
import { useTheme } from './ThemeProvider';
import { TaskItem } from './TaskItem';
import * as styles from './TaskManager.css';

export interface Task {
  id: string;
  title: string;
  status: 'backlog' | 'current' | 'completed';
  isCompleted: boolean;
}

type ColumnVariant = 'neutral' | 'primary' | 'success';

function DroppableColumn({ id, title, tasks, children, toggleComplete, removeTask, inputComponent, isTarget, variant = 'neutral' }: { id: string; title: string; tasks: Task[]; children?: React.ReactNode; toggleComplete: (id: string) => void; removeTask: (id: string) => void; inputComponent?: React.ReactNode; isTarget?: boolean; variant?: ColumnVariant }) {
  const { setNodeRef } = useDroppable({ id });
  
  return (
    <div className={clsx(styles.boardColumn, isTarget && styles.boardColumnOver[variant])}>
      <div className={styles.columnTitle}>
        {title} 
      </div>
      <SortableContext id={id} items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
        <div ref={setNodeRef} className={styles.taskList}>
          {tasks.map(task => (
            <TaskItem key={task.id} task={task} onToggleComplete={() => toggleComplete(task.id)} onRemove={() => removeTask(task.id)} />
          ))}
          {children}
        </div>
      </SortableContext>
      {inputComponent}
    </div>
  );
}

export function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [inputTitle, setInputTitle] = useState('');
  const [mounted, setMounted] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [dragOrigin, setDragOrigin] = useState<'backlog' | 'current' | 'completed' | null>(null);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    // eslint-disable-next-line react-hooks/exhaustive-deps
    setMounted(true);
    const stored = localStorage.getItem('tasks');
    if (stored) {
      try {
        setTasks(JSON.parse(stored));
      } catch {}
    }
  }, []);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem('tasks', JSON.stringify(tasks));
    }
  }, [tasks, mounted]);

  const addTask = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputTitle.trim()) return;
    const newTask: Task = {
      id: Math.random().toString(36).substring(2, 9),
      title: inputTitle.trim(),
      status: 'backlog',
      isCompleted: false,
    };
    setTasks(prev => [...prev, newTask]);
    setInputTitle('');
  };

  const toggleTaskCompletion = (id: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === id) {
        if (t.status === 'completed' || t.isCompleted) {
          return { ...t, isCompleted: false, status: 'backlog' };
        } else {
          return { ...t, isCompleted: true, status: 'completed' };
        }
      }
      return t;
    }));
  };

  const removeTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const taskId = event.active.id.toString();
    setActiveId(taskId);
    
    // We can confidently read `tasks` directly from the closure scope 
    // because this function is recreated on every render with the freshest tasks array!
    const task = tasks.find(t => t.id === taskId);
    if (task) setDragOrigin(task.status);
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id.toString();
    const overId = over.id.toString();

    if (activeId === overId) return;

    setTasks(prev => {
      const activeIdx = prev.findIndex(t => t.id === activeId);
      const overIdx = prev.findIndex(t => t.id === overId);
      if (activeIdx === -1) return prev;

      const activeTask = prev[activeIdx];
      const isOverContainer = overId === 'backlog' || overId === 'current' || overId === 'completed';
      
      let destinationStatus = activeTask.status;
      if (isOverContainer) {
        destinationStatus = overId as 'backlog' | 'current' | 'completed';
      } else if (overIdx >= 0) {
        destinationStatus = prev[overIdx].status;
      }

      if (activeTask.status !== destinationStatus) {
        const nextTasks = [...prev];
        nextTasks[activeIdx] = { 
          ...activeTask, 
          status: destinationStatus,
          isCompleted: destinationStatus === 'completed'
        };

        if (!isOverContainer && overIdx >= 0) {
          return arrayMove(nextTasks, activeIdx, overIdx);
        } else {
          return arrayMove(nextTasks, activeIdx, nextTasks.length - 1);
        }
      }
      return prev;
    });
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveId(null);
    setDragOrigin(null);
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id.toString();
    const overId = over.id.toString();

    const activeTask = tasks.find(t => t.id === activeId);
    const overTask = tasks.find(t => t.id === overId);

    if (activeTask && overTask && activeTask.status === overTask.status) {
      setTasks(prev => {
        const activeIdx = prev.findIndex(t => t.id === activeId);
        const overIdx = prev.findIndex(t => t.id === overId);
        return arrayMove(prev, activeIdx, overIdx);
      });
    }
  };

  if (!mounted) return null;

  const backlogTasks = tasks.filter(t => t.status === 'backlog');
  const currentTasks = tasks.filter(t => t.status === 'current');
  const completedTasks = tasks.filter(t => t.status === 'completed');

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Focused Tasks</h1>
        <button onClick={toggleTheme} className={styles.buttonIcon} aria-label="Toggle theme">
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </header>

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragStart={handleDragStart} onDragOver={handleDragOver} onDragEnd={handleDragEnd}>
        <div className={styles.board}>
          
          <DroppableColumn 
            id="backlog" 
            title="Backlog 📋" 
            tasks={backlogTasks} 
            toggleComplete={toggleTaskCompletion}
            removeTask={removeTask}
            isTarget={!!activeId && dragOrigin !== 'backlog' && backlogTasks.some(task => task.id === activeId)}
            variant="neutral"
            inputComponent={
              <form onSubmit={addTask} className={styles.inputForm}>
                <input
                  type="text"
                  placeholder="What do you need to do?"
                  value={inputTitle}
                  onChange={e => setInputTitle(e.target.value)}
                  className={styles.inputField}
                />
                <button type="submit" className={styles.buttonPrimary}>
                  <Plus size={20} />
                </button>
              </form>
            }
          >
            {backlogTasks.length === 0 && (
              <div className={styles.emptyStateContainer.neutral}>
                <div className={styles.emptyStateIcon.neutral}>
                  <ListTodo size={48} strokeWidth={1.5} />
                </div>
                <div className={styles.emptyStateTitle}>All caught up!</div>
                <div className={styles.emptyStateSubtitle}>Add some tasks below<br/>to start your flow.</div>
              </div>
            )}
          </DroppableColumn>

          <DroppableColumn 
            id="current" 
            title="Focus Session 🎯" 
            tasks={currentTasks} 
            toggleComplete={toggleTaskCompletion}
            removeTask={removeTask}
            variant="primary"
            isTarget={!!activeId && dragOrigin !== 'current' && currentTasks.some(task => task.id === activeId)}
          >
            {currentTasks.length === 0 && (
              <div className={styles.emptyStateContainer.neutral}>
                <div className={styles.emptyStateIcon.neutral}>
                  <Inbox size={48} strokeWidth={1.5} />
                </div>
                <div className={styles.emptyStateTitle}>Nothing here yet 🚀</div>
                <div className={styles.emptyStateSubtitle}>Drag your next task here.<br/>Let&apos;s get focused.</div>
              </div>
            )}
          </DroppableColumn>

          <DroppableColumn
            id="completed"
            title="Completed 🎉"
            tasks={completedTasks}
            toggleComplete={toggleTaskCompletion}
            removeTask={removeTask}
            isTarget={!!activeId && dragOrigin !== 'completed' && completedTasks.some(task => task.id === activeId)}
            variant="success"
          >
            {completedTasks.length === 0 && (
              <div className={styles.emptyStateContainer.success}>
                <div className={styles.emptyStateIcon.success}>
                  <Check size={48} strokeWidth={1.5} />
                </div>
                <div className={styles.emptyStateTitle}>Done!</div>
                <div className={styles.emptyStateSubtitle}>Watch your progress ✓</div>
              </div>
            )}
          </DroppableColumn>

        </div>
        
        <DragOverlay>
          {activeId ? (() => {
            const activeTask = tasks.find(t => t.id === activeId);
            if (!activeTask) return null;
            return (
              <div
                className={styles.taskItem}
                style={{
                  boxShadow: 'var(--shadows-drag)',
                  transform: 'scale(1.02)',
                  opacity: 0.9,
                }}
              >
                <div className={styles.taskDragHandle}>
                  <GripVertical size={20} />
                </div>
                <div className={styles.taskText} style={{ textDecoration: activeTask.isCompleted ? 'line-through' : 'none' }}>
                  {activeTask.title}
                </div>
                <div className={styles.actionsContainer}>
                  <button className={styles.completeButton}>
                    <Check size={16} />
                  </button>
                  <button className={styles.deleteButton}>
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            );
          })() : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
}
