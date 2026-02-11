'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Plus } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { CalendarPicker } from '@/components/CalendarPicker';

export function NewTaskModal() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isAddingProject, setIsAddingProject] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedStartDate, setSelectedStartDate] = useState<Date | null>(null);
  const [selectedDueDate, setSelectedDueDate] = useState<Date | null>(null);
  const [calendarMode, setCalendarMode] = useState<'start' | 'due'>('start');

  const {
    isNewTaskModalOpen,
    setIsNewTaskModalOpen,
    projects,
    selectedProjectForTask,
    setSelectedProjectForTask,
    addTask,
    addProject,
  } = useAppStore();

  const handleCreateTask = () => {
    if (!title.trim() || !selectedProjectForTask) return;

    // Helper to format dates for storage
    const formatDate = (date: Date | null) => {
      if (!date) return 'Today';
      const today = new Date();
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);

      if (date.toDateString() === today.toDateString()) return 'Today';
      if (date.toDateString() === tomorrow.toDateString()) return 'Tomorrow';
      
      return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric', 
        year: 'numeric' 
      });
    };

    addTask({
      title: title.trim(),
      description: description.trim(),
      startDate: formatDate(selectedStartDate),
      dueDate: formatDate(selectedDueDate),
      projectId: selectedProjectForTask,
      isCompleted: false,
    });

    // Reset and Close
    setTitle('');
    setDescription('');
    setSelectedStartDate(null);
    setSelectedDueDate(null);
    setSelectedProjectForTask(null);
    setIsNewTaskModalOpen(false);
  };

  const handleAddProject = () => {
    if (!newProjectName.trim()) return;

    addProject({
      name: newProjectName.trim(),
      colorGradient: 'from-blue-500 to-blue-600',
      icon: '📁',
    });

    setNewProjectName('');
    setIsAddingProject(false);
  };

  return (
    <AnimatePresence>
      {isNewTaskModalOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            onClick={() => setIsNewTaskModalOpen(false)}
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 pointer-events-none"
          >
            <div className="glass-morphism w-full max-w-md rounded-3xl p-6 shadow-2xl pointer-events-auto bg-white/90">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-semibold text-gray-900">New Task</h2>
                <button onClick={() => setIsNewTaskModalOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>

              {/* Task Title & Description */}
              <div className="space-y-4 mb-6">
                <input
                  type="text"
                  placeholder="Task Title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full text-lg font-medium bg-transparent border-b border-gray-200 focus:border-blue-500 outline-none pb-2 transition-colors"
                />
                <textarea
                  placeholder="Add description..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-transparent text-gray-600 outline-none resize-none h-20 text-sm"
                />
              </div>

              {/* Date Selection */}
              <div className="mb-6">
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Dates</label>
                <div className="grid grid-cols-2 gap-4">
                  <DateButton 
                    label="START" 
                    date={selectedStartDate} 
                    onClick={() => { setCalendarMode('start'); setShowCalendar(!showCalendar); }}
                  />
                  <DateButton 
                    label="DUE" 
                    date={selectedDueDate} 
                    onClick={() => { setCalendarMode('due'); setShowCalendar(!showCalendar); }}
                  />
                </div>
                
                {showCalendar && (
                  <div className="mt-4 p-2 bg-white rounded-xl border border-gray-100 shadow-xl">
                    <CalendarPicker
                      selected={calendarMode === 'start' ? (selectedStartDate || new Date()) : (selectedDueDate || new Date())}
                      onSelect={(date) => {
                        calendarMode === 'start' ? setSelectedStartDate(date) : setSelectedDueDate(date);
                        setShowCalendar(false);
                      }}
                    />
                  </div>
                )}
              </div>

              {/* Project Selection */}
              <div className="mb-8">
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Project</label>
                <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
                  {projects.map((project) => (
                    <button
                      key={project.id}
                      onClick={() => setSelectedProjectForTask(project.id)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap border ${
                        selectedProjectForTask === project.id
                          ? 'bg-gray-900 text-white border-gray-900'
                          : 'bg-white text-gray-700 border-gray-200 hover:border-gray-400'
                      }`}
                    >
                      <span>{project.icon}</span>
                      {project.name}
                    </button>
                  ))}
                  <button 
                    onClick={() => setIsAddingProject(true)}
                    className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-100 text-gray-500 shrink-0"
                  >
                    <Plus size={18} />
                  </button>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={handleCreateTask}
                disabled={!title.trim() || !selectedProjectForTask}
                className={`w-full py-4 rounded-2xl font-medium transition-all ${
                  title.trim() && selectedProjectForTask 
                  ? 'bg-blue-500 text-white hover:bg-blue-600' 
                  : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                }`}
              >
                Create Task
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// Helper Sub-component for clean JSX
function DateButton({ label, date, onClick }: { label: string, date: Date | null, onClick: () => void }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-[10px] text-gray-400 font-bold ml-1">{label}</span>
      <button
        onClick={onClick}
        className="flex items-center gap-2 px-3 py-2.5 bg-gray-50 rounded-xl text-sm font-medium text-gray-700 border border-gray-100"
      >
        <Calendar className="w-4 h-4 text-gray-400" />
        {date ? date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : 'Set date'}
      </button>
    </div>
  );
}