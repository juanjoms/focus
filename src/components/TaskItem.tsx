"use client";

import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Check, Trash2 } from 'lucide-react';
import clsx from 'clsx';
import * as styles from './TaskManager.css';
import { Task } from './TaskManager';

interface TaskItemProps {
  task: Task;
  onToggleComplete: () => void;
  onRemove: () => void;
}

export function TaskItem({ task, onToggleComplete, onRemove }: TaskItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={clsx(styles.taskItem, isDragging && styles.taskItemDragging)}
      {...attributes}
      {...listeners}
    >
      <div className={styles.taskDragHandle}>
        <GripVertical size={20} />
      </div>
      
      <div className={clsx(styles.taskText, task.isCompleted && styles.taskCompletedText)}>
        {task.title}
      </div>

      <div 
        className={styles.actionsContainer}
        onPointerDown={(e) => e.stopPropagation()}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') e.stopPropagation();
        }}
      >
        <button
          onClick={onToggleComplete}
          className={clsx(styles.completeButton, task.isCompleted && styles.completeButtonActive)}
          aria-label="Mark completed"
        >
          <Check size={16} />
        </button>
        <button
          onClick={onRemove}
          className={styles.deleteButton}
          aria-label="Delete task"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}
