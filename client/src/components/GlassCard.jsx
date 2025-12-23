import { motion } from 'framer-motion';
import clsx from 'clsx';

const GlassCard = ({ children, className, ...props }) => {
    return (
        <motion.div
            className={clsx('glass-panel overflow-hidden', className)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            {...props}
        >
            {children}
        </motion.div>
    );
};

export default GlassCard;
