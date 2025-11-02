import { motion } from 'motion/react';

interface PortalProps {
  title: string;
  position: { x: number; y: number };
  onClick: () => void;
  index: number;
}

export default function Portal({ title, position, onClick, index }: PortalProps) {
  return (
    <motion.button
      className="absolute group"
      style={{
        left: `calc(50% + ${position.x}px)`,
        top: `calc(50% + ${position.y}px)`,
        transform: 'translate(-50%, -50%)',
      }}
      initial={{ opacity: 0, scale: 0, rotateZ: -180 }}
      animate={{ opacity: 1, scale: 1, rotateZ: 0 }}
      transition={{ 
        duration: 0.6, 
        delay: 0.2 + index * 0.08,
        type: 'spring',
        stiffness: 150,
      }}
      whileHover={{ 
        scale: 1.15,
        y: -5,
        transition: { duration: 0.2 }
      }}
      onClick={onClick}
    >
      <div className="relative">
        {/* Premium Glassmorphic Portal Card */}
        <motion.div
          className="w-32 h-32 md:w-40 md:h-40 rounded-3xl bg-gradient-to-br from-blue-900/60 to-violet-900/60 backdrop-blur-xl border-2 border-violet-500/40 flex flex-col items-center justify-center shadow-[0_8px_32px_rgba(126,34,206,0.3)] p-4"
          whileHover={{
            borderColor: 'rgba(126, 34, 206, 0.8)',
            boxShadow: '0 12px 48px rgba(126, 34, 206, 0.5)',
            backgroundColor: 'rgba(30, 58, 138, 0.7)',
          }}
          style={{
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Icon Placeholder - would add specific icons per portal */}
          <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-gradient-to-br from-violet-500/30 to-purple-500/30 border border-violet-400/40 mb-2 flex items-center justify-center">
            <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-violet-400/60" />
          </div>
          
          <span className="text-white text-center tracking-wide">{title}</span>
          
          {/* Subtle shimmer effect */}
          <motion.div
            className="absolute inset-0 rounded-3xl bg-gradient-to-r from-transparent via-white/5 to-transparent"
            animate={{
              x: ['-100%', '100%'],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'linear',
              delay: index * 0.5,
            }}
          />
        </motion.div>

        {/* Enhanced Glow Effect */}
        <motion.div
          className="absolute inset-0 rounded-3xl bg-gradient-to-r from-violet-500/30 to-purple-500/30 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"
        />
        
        {/* Connection Line to Center (subtle) */}
        <motion.div
          className="absolute w-0.5 h-8 bg-gradient-to-b from-violet-500/20 to-transparent -z-20"
          style={{
            top: '50%',
            left: '50%',
            transform: `translate(-50%, -50%) rotate(${Math.atan2(position.y, position.x) * 180 / Math.PI + 90}deg)`,
            transformOrigin: 'top',
          }}
          animate={{
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: index * 0.3,
          }}
        />
      </div>
    </motion.button>
  );
}
