import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTasks } from '../context/TaskContext';
import GlassCard from '../components/GlassCard';
import TaskItem from '../components/TaskItem';
import TaskModal from '../components/TaskModal';
import { LogOut, Plus, CheckCircle, Search } from 'lucide-react';
import { DndContext, closestCenter } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable';

const Dashboard = () => {
    const { user, logout } = useAuth();
    const { tasks } = useTasks();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [search, setSearch] = useState('');
    const [activeTab, setActiveTab] = useState('All');

    // Add basic client-side DnD - note: for real persistence, we'd enable update API onDragEnd
    const handleDragEnd = (event) => {
        // Placeholder for DnD Logic: In a full app with database order, we'd update the 'order' field.
        // For now, we will just rely on the database fetch order.
        console.log('Drag end', event);
    };

    const filteredTasks = tasks.filter(t => {
        const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase());
        const matchesTab = activeTab === 'All' || t.category === activeTab;
        return matchesSearch && matchesTab;
    });

    return (
        <div className="min-h-screen p-8">
            <header className="flex justify-between items-center mb-12">
                <div>
                    <h1 className="text-4xl text-white font-serif tracking-tight">Good evening, <span className="text-luxury-gold">{user?.name}</span></h1>
                    <p className="text-gray-400 mt-2">You have {tasks.filter(t => t.status === 'pending').length} tasks pending.</p>
                </div>
                <div className="flex gap-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-3 text-gray-500" size={18} />
                        <input
                            className="glass-input pl-10 w-64"
                            placeholder="Search tasks..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                    <button
                        onClick={logout}
                        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-luxury-charcoal hover:bg-white/10 transition-colors text-sm border border-white/5"
                    >
                        <LogOut size={16} />
                        Sign Out
                    </button>
                </div>
            </header>

            <main className="grid grid-cols-12 gap-8">
                {/* Task List Area */}
                <div className="col-span-12 lg:col-span-8 space-y-4">
                    <GlassCard className="p-6 min-h-[500px]">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-2xl font-serif flex items-center gap-3">
                                <CheckCircle className="text-luxury-gold" />
                                My Tasks
                            </h2>
                            <div className="flex gap-2">
                                {['All', 'Work', 'Personal'].map(tab => (
                                    <button
                                        key={tab}
                                        onClick={() => setActiveTab(tab)}
                                        className={`px-3 py-1 rounded-lg text-sm transition-colors ${activeTab === tab ? 'bg-luxury-gold text-black' : 'text-gray-400 hover:text-white'}`}
                                    >
                                        {tab}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                            <SortableContext items={filteredTasks.map(t => t._id)} strategy={verticalListSortingStrategy}>
                                <div className="space-y-3">
                                    {filteredTasks.length > 0 ? filteredTasks.map(task => (
                                        <TaskItem key={task._id} task={task} />
                                    )) : (
                                        <p className="text-center text-gray-500 py-10">No tasks found. Create one!</p>
                                    )}
                                </div>
                            </SortableContext>
                        </DndContext>
                    </GlassCard>
                </div>

                {/* Sidebar */}
                <div className="col-span-12 lg:col-span-4 space-y-6">
                    <GlassCard className="p-6">
                        <h3 className="text-lg font-medium mb-4">Categories</h3>
                        <div className="space-y-3">
                            {['Work', 'Personal', 'Health', 'Study'].map(cat => (
                                <div key={cat} className="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 transition-colors cursor-pointer group">
                                    <span className="text-gray-300 group-hover:text-white">{cat}</span>
                                    <span className="text-xs bg-luxury-gold/10 text-luxury-gold px-2 py-1 rounded">
                                        {tasks.filter(t => t.category === cat).length}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </GlassCard>

                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="btn-primary w-full flex items-center justify-center gap-2"
                    >
                        <Plus size={20} />
                        New Task
                    </button>
                </div>
            </main>

            <TaskModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </div>
    );
};

export default Dashboard;
