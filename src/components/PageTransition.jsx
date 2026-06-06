import React from 'react'
import { motion } from 'framer-motion'
function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 ,y : -20}}
      transition={{ duration: 0.7 }}
    >
      {children}
    </motion.div>
  )
}

export default PageTransition