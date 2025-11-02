import { motion } from 'motion/react';
import profileImage from 'figma:asset/b89010cfe61549e32328264750042804660ce631.png';

export default function AvatarHub() {
  return (
    <motion.div
      className="relative z-10"
      initial={{ scale: 0, rotateY: -180 }}
      animate={{ scale: 1, rotateY: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      {/* Outer Glow Ring */}
      <motion.div
        className="absolute inset-0 w-64 h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-r from-violet-500/20 via-purple-500/20 to-blue-500/20 blur-3xl"
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{
          transform: 'translate(-50%, -50%)',
          left: '50%',
          top: '50%',
        }}
      />

      {/* Main Avatar Container */}
      <motion.div
        className="relative w-56 h-56 md:w-72 md:h-72 rounded-full"
        whileHover={{ 
          scale: 1.05,
          transition: { duration: 0.3 }
        }}
      >
        {/* Triple Ring Border */}
        <div className="absolute inset-0 rounded-full border-4 border-violet-500/40 shadow-[0_0_60px_rgba(126,34,206,0.4)]" />
        <div className="absolute inset-2 rounded-full border-2 border-purple-400/30" />
        <div className="absolute inset-4 rounded-full border border-blue-400/20" />

        {/* Clean Image Container - No Overlays */}
        <motion.div
          className="absolute inset-6 rounded-full overflow-hidden bg-black"
          whileHover={{
            rotateY: 5,
            rotateX: 5,
          }}
        >
          <img 
            src={profileImage} 
            alt="Vishnu Vardhan Burri - Founder & CEO" 
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Rotating Particles Ring */}
        {[...Array(12)].map((_, i) => {
          const angle = i * 30;
          const particleRadius = 150;
          return (
            <motion.div
              key={i}
              className="absolute w-3 h-3 bg-gradient-to-r from-violet-500 to-purple-500 rounded-full shadow-[0_0_10px_rgba(126,34,206,0.8)]"
              style={{
                top: '50%',
                left: '50%',
              }}
              animate={{
                x: [
                  0,
                  Math.cos(angle * Math.PI / 180) * particleRadius,
                ],
                y: [
                  0,
                  Math.sin(angle * Math.PI / 180) * particleRadius,
                ],
                scale: [0.5, 1, 0.5],
                opacity: [0.3, 1, 0.3],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: i * 0.15,
                ease: 'linear',
              }}
            />
          );
        })}
      </motion.div>

      {/* Premium Title Badge */}
      <motion.div
        className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 whitespace-nowrap"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        <div className="px-6 py-3 bg-gradient-to-r from-violet-600/40 to-purple-600/40 backdrop-blur-md border border-violet-500/40 rounded-full shadow-[0_0_30px_rgba(126,34,206,0.3)]">
          <p className="text-white tracking-wider">CEO & FOUNDER</p>
          <p className="text-violet-300 text-center">Xavira Group</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
