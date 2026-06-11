import { motion } from 'framer-motion'
import './App.css'

export default function App() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  }

  return (
    <motion.div
      className="container"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.h1 variants={itemVariants}>
        Welcome to Framer Motion
      </motion.h1>

      <motion.p variants={itemVariants}>
        Build beautiful, interactive websites with smooth animations
      </motion.p>

      <motion.button
        variants={itemVariants}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Get Started
      </motion.button>

      <motion.div
        className="box"
        animate={{
          rotate: 360,
          transition: {
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          },
        }}
      />
    </motion.div>
  )
}
