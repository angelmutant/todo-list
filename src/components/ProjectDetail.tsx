'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Check, ChevronDown, ChevronUp, ArrowLeft } from 'lucide-react';
import { Project, Task } from '@/types';
import { useAppStore } from '@/store/useAppStore';

interface ProjectDetailProps {
  project: Project;
  onBack: () => void;
}

export function ProjectDetail({ project, onBack }: ProjectDetailProps) {
  const [showCompleted, setShowCompleted] = useState(true);
  const {
    getTasksByProject,
    toggleTaskComplete,
    setIsNewTaskModalOpen,
    setSelectedProjectForTask,
    getProjectProgress,
  } = useAppStore();

  const tasks = getTasksByProject(project.id);
  const activeTasks = tasks.filter(task => !task.isCompleted);
  const completedTasks = tasks.filter(task => task.isCompleted);
  const progress = getProjectProgress(project.id);

  const handleAddTask = () => {
    setSelectedProjectForTask(project.id);
    setIsNewTaskModalOpen(true);
  };

  return (
    <motion.div
      layoutId={`project-${project.id}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="bg-white rounded-3xl border border-gray-200 overflow-hidden"
    >
      {/* Header */}
      <div className="bg-gray-900 p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={onBack}
            className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-2">
            <span className="text-2xl">{project.icon}</span>
            <h3 className="text-xl font-bold">{project.name}</h3>
          </div>
          <div className="w-8 h-8" />
        </div>
        <div className="flex items-center gap-4">
          <div className="bg-white/20 backdrop-blur-sm rounded-full px-3 py-1">
            <span className="text-sm font-medium">
              {progress.completed}/{progress.total} tasks
            </span>
          </div>
          <div className="flex-1 bg-white/20 rounded-full h-2">
            <div
              className="bg-white rounded-full h-2 transition-all duration-300"
              style={{
                width: `${progress.total > 0 ? (progress.completed / progress.total) * 100 : 0}%`,
              }}
            />
          </div>
        </div>
      </div>

      {/* Tasks */}
      <div className="p-6">
        {/* Active Tasks */}
        <div className="mb-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Active Tasks</h4>
          {activeTasks.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No active tasks</p>
          ) : (
            <div className="space-y-3">
              {activeTasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggle={() => toggleTaskComplete(task.id)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Completed Tasks */}
        {completedTasks.length > 0 && (
          <div>
            <button
              onClick={() => setShowCompleted(!showCompleted)}
              className="flex items-center gap-2 text-lg font-semibold text-gray-900 mb-4 hover:text-gray-700 transition-colors"
            >
              COMPLETED ({completedTasks.length})
              {showCompleted ? (
                <ChevronUp className="w-5 h-5" />
              ) : (
                <ChevronDown className="w-5 h-5" />
              )}
            </button>
            {showCompleted && (
              <div className="space-y-3">
                {completedTasks.map((task) => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    onToggle={() => toggleTaskComplete(task.id)}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Floating Action Button */}
      <button
        onClick={handleAddTask}
        className="fixed bottom-8 right-8 w-14 h-14 bg-blue-500 rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110"
      >
        <Plus className="w-6 h-6" />
      </button>
    </motion.div>
  );
}

interface TaskItemProps {
  task: Task;
  onToggle: () => void;
}

function TaskItem({ task, onToggle }: TaskItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex items-start gap-3 p-3 rounded-2xl hover:bg-gray-50 transition-colors cursor-pointer"
      onClick={onToggle}
    >
      <div className={`w-5 h-5 rounded-full border-2 border-gray-300 transition-all duration-200 mt-0.5 flex items-center justify-center ${task.isCompleted ? 'bg-gray-900 border-gray-900' : ''}`}>
        {task.isCompleted && <Check className="w-3 h-3 text-white" />}
      </div>
      <div className="flex-1">
        <h5
          className={`font-medium ${
            task.isCompleted ? 'text-gray-500 line-through' : 'text-gray-900'
          }`}
        >
          {task.title}
        </h5>
        {task.description && (
          <p
            className={`text-sm mt-1 ${
              task.isCompleted ? 'text-gray-400 line-through' : 'text-gray-600'
            }`}
          >
            {task.description}
          </p>
        )}
        <div className="flex items-center gap-2 mt-2">
          <span className="text-xs text-gray-500">{task.dueDate}</span>
        </div>
      </div>
    </motion.div>
  );
}
