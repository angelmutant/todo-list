'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, MoreHorizontal, Clock, User, CheckCircle2, ListTodo, AlertCircle } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { NewTaskModal } from '@/components/NewTaskModal';
import { ProjectDetail } from '@/components/ProjectDetail';
import { DemoPhysics } from '@/components/DemoPhysics';
import { gsap } from 'gsap';

export default function Home() {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [clickAnimation, setClickAnimation] = useState<{ x: number, y: number } | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  
  const {
    projects,
    tasks,
    isNewTaskModalOpen,
    setIsNewTaskModalOpen,
    getProjectProgress,
    setSelectedProjectForTask,
  } = useAppStore();

  // FIX: Derived state to find the actual project object
  const selectedProject = projects.find(p => p.id === selectedProjectId);

  // Statistics
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.isCompleted).length;
  const pendingTasks = totalTasks - completedTasks;

  // Cleanup confetti after animation
  useEffect(() => {
    if (showConfetti) {
      const timer = setTimeout(() => setShowConfetti(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [showConfetti]);

  // GSAP Confetti Logic
  useEffect(() => {
    if (showConfetti) {
      const canvas = document.getElementById('confetti-canvas') as HTMLCanvasElement;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      const particles = Array.from({ length: 100 }).map(() => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 10,
        vy: (Math.random() - 0.5) * 10,
        radius: Math.random() * 3 + 1,
        color: ['#007aff', '#34c759', '#ff9500'][Math.floor(Math.random() * 3)],
        alpha: 1,
      }));

      const ctxAnimate = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
          p.x += p.vx;
          p.y += p.vy;
          p.alpha *= 0.96;
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
        });
      };

      gsap.ticker.add(ctxAnimate);
      return () => gsap.ticker.remove(ctxAnimate);
    }
  }, [showConfetti]);

  const handleProjectClick = (projectId: string, event: React.MouseEvent) => {
    setSelectedProjectId(projectId);
    setClickAnimation({ x: event.clientX, y: event.clientY });
    setShowConfetti(true);
    setTimeout(() => setClickAnimation(null), 1000);
  };

  const handleNewTask = () => {
    const projectId = selectedProjectId || projects[0]?.id;
    if (projectId) setSelectedProjectForTask(projectId);
    setIsNewTaskModalOpen(true);
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden" style={{ background: 'var(--background)' }}>
      <DemoPhysics />
      
      <div className="relative z-10">
        {/* Header */}
        <header className="sticky top-0 z-50 border-b glass-morphism" style={{ background: 'var(--surface-secondary)' }}>
          <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full flex items-center justify-center bg-blue-500 shadow-lg shadow-blue-200">
                <User className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight text-gray-900">Hello, Angel</h1>
                <p className="text-xs text-gray-500 font-medium">{projects.length} Active Projects</p>
              </div>
            </div>
            
            <div className="flex gap-3">
              <motion.button
                onClick={handleNewTask}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="apple-button bg-black text-white px-4 py-2 rounded-full flex items-center gap-2 text-sm font-semibold"
              >
                <Plus size={16} /> New Task
              </motion.button>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-6 py-8">
          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <StatCard label="Total Tasks" value={totalTasks} icon={<ListTodo className="text-blue-500" />} color="bg-blue-500" progress={100} />
            <StatCard label="Completed" value={completedTasks} icon={<CheckCircle2 className="text-green-500" />} color="bg-green-500" progress={totalTasks ? (completedTasks / totalTasks) * 100 : 0} />
            <StatCard label="Pending" value={pendingTasks} icon={<AlertCircle className="text-orange-500" />} color="bg-orange-500" progress={totalTasks ? (pendingTasks / totalTasks) * 100 : 0} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Project List */}
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Your Projects</h2>
              {projects.map((project) => {
                const progress = getProjectProgress(project.id);
                const percent = progress.total > 0 ? (progress.completed / progress.total) * 100 : 0;
                
                return (
                  <motion.div
                    key={project.id}
                    layoutId={`project-${project.id}`}
                    onClick={(e) => handleProjectClick(project.id, e)}
                    className={`apple-card p-5 cursor-pointer border transition-all ${selectedProjectId === project.id ? 'border-blue-500 ring-2 ring-blue-50' : 'border-gray-100 hover:border-gray-300'}`}
                    whileHover={{ y: -2 }}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl p-2 bg-gray-50 rounded-xl">{project.icon}</span>
                        <h3 className="font-bold text-gray-800">{project.name}</h3>
                      </div>
                      <Plus className="text-gray-400 hover:text-gray-900" size={18} onClick={(e) => { e.stopPropagation(); handleNewTask(); }} />
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${percent}%` }}
                          className={`h-full bg-gradient-to-r ${project.colorGradient}`} 
                        />
                      </div>
                      <span className="text-[10px] font-bold text-gray-400">{progress.completed}/{progress.total}</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Detail View */}
            <div className="sticky top-24">
              <AnimatePresence mode="wait">
                {selectedProject ? (
                  <ProjectDetail
                    key={selectedProject.id}
                    project={selectedProject}
                    onBack={() => setSelectedProjectId(null)}
                  />
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="apple-card p-12 flex flex-col items-center justify-center text-center border-dashed border-2 border-gray-200"
                  >
                    <div className="w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center mb-4">
                      <Clock className="w-8 h-8 text-gray-300" />
                    </div>
                    <h3 className="text-gray-900 font-bold">No Project Selected</h3>
                    <p className="text-gray-500 text-sm max-w-[200px] mt-1">Select a project on the left to see your detailed tasks.</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </main>
      </div>

      <NewTaskModal />

      {/* Visual Effects */}
      <AnimatePresence>
        {clickAnimation && (
          <motion.div
            initial={{ scale: 0, opacity: 0.5 }}
            animate={{ scale: 4, opacity: 0 }}
            className="fixed w-10 h-10 rounded-full pointer-events-none z-[60]"
            style={{ 
              left: clickAnimation.x - 20, 
              top: clickAnimation.y - 20, 
              background: 'radial-gradient(circle, rgba(0,122,255,0.4) 0%, transparent 70%)' 
            }}
          />
        )}
      </AnimatePresence>
      
      <canvas 
        id="confetti-canvas" 
        className="fixed inset-0 pointer-events-none z-50"
      />
    </div>
  );
}

// Helper Sub-component for Stats
function StatCard({ label, value, icon, color, progress }: any) {
  return (
    <div className="apple-card p-6 border border-gray-100">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{label}</p>
          <p className="text-3xl font-bold text-gray-900">{value}</p>
        </div>
        <div className="p-3 rounded-2xl bg-gray-50">{icon}</div>
      </div>
      <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          className={`h-full ${color}`} 
        />
      </div>
    </div>
  );
}