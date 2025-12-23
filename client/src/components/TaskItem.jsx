import { motion } from 'framer-motion';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Check, Clock, GripVertical, Trash2 } from 'lucide-react';
import clsx from 'clsx';
import { useTasks } from '../context/TaskContext';

const TaskItem = ({ task }) => {
    const { updateTask, deleteTask } = useTasks();
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
    } = useSortable({ id: task._id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    const handleToggle = () => {
        updateTask(task._id, { ...task, status: task.status === 'completed' ? 'pending' : 'completed' });
    };

    return (
        <motion.div
            ref={setNodeRef}
            style={style}
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className={clsx(
                "group flex items-center gap-4 p-4 rounded-xl mb-3 border backdrop-blur-sm transition-all relative overflow-hidden",
                task.status === 'completed'
                    ? "bg-white/5 border-white/5 opacity-60"
                    : "bg-luxury-charcoal/50 border-white/10 hover:border-luxury-gold/30 hover:shadow-[0_4px_20px_rgba(0,0,0,0.2)]"
            )}
        >
            {/* Priority Indicator */}
            <div className={clsx(
                "absolute left-0 top-0 bottom-0 w-1",
                task.priority === 'High' ? 'bg-red-500' :
                    task.priority === 'Medium' ? 'bg-luxury-gold' : 'bg-green-500'
            )} />

            <button {...attributes} {...listeners} className="text-gray-500 cursor-grab active:cursor-grabbing hover:text-white">
                <GripVertical size={18} />
            </button>

            <button
                onClick={handleToggle}
                className={clsx(
                    "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors",
                    task.status === 'completed' ? "bg-luxury-gold border-luxury-gold text-black" : "border-gray-500 hover:border-luxury-gold"
                )}
            >
                {task.status === 'completed' && <Check size={14} strokeWidth={3} />}
            </button>

            <div className="flex-1">
                <h4 className={clsx(
                    "font-medium transition-all",
                    task.status === 'completed' ? "line-through text-gray-500" : "text-gray-200"
                )}>{task.title}</h4>
                {task.dueDate && (
                    <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                        <Clock size={12} />
                        <span>{new Date(task.dueDate).toLocaleDateString()}</span>
                    </div>
                )}
            </div>

            <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => deleteTask(task._id)} className="text-gray-500 hover:text-red-400">
                    <Trash2 size={18} />
                </button>
            </div>
        </motion.div>
    );
};

export default TaskItem;
