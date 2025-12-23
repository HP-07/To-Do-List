import { useState } from 'react';
import GlassCard from './GlassCard';
import { useTasks } from '../context/TaskContext';
import { X } from 'lucide-react';

const TaskModal = ({ isOpen, onClose }) => {
    const { addTask } = useTasks();
    const [title, setTitle] = useState('');
    const [category, setCategory] = useState('Personal');
    const [priority, setPriority] = useState('Medium');
    const [dueDate, setDueDate] = useState('');

    if (!isOpen) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        await addTask({ title, category, priority, dueDate });
        onClose();
        setTitle(''); // Reset
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <GlassCard className="w-full max-w-lg p-6 relative">
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white">
                    <X size={24} />
                </button>

                <h2 className="text-2xl font-serif text-luxury-gold mb-6">Create New Task</h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm text-gray-400 mb-2">Task Title</label>
                        <input
                            className="glass-input w-full"
                            placeholder="What needs to be done?"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm text-gray-400 mb-2">Category</label>
                            <select
                                className="glass-input w-full bg-luxury-charcoal text-white"
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                            >
                                <option>Personal</option>
                                <option>Work</option>
                                <option>Health</option>
                                <option>Study</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm text-gray-400 mb-2">Priority</label>
                            <select
                                className="glass-input w-full bg-luxury-charcoal text-white"
                                value={priority}
                                onChange={(e) => setPriority(e.target.value)}
                            >
                                <option>Low</option>
                                <option>Medium</option>
                                <option>High</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm text-gray-400 mb-2">Due Date</label>
                        <input
                            type="date"
                            className="glass-input w-full bg-luxury-charcoal text-gray-300"
                            value={dueDate}
                            onChange={(e) => setDueDate(e.target.value)}
                        />
                    </div>

                    <div className="pt-4">
                        <button className="btn-primary w-full shadow-lg">Create Task</button>
                    </div>
                </form>
            </GlassCard>
        </div>
    );
};

export default TaskModal;
