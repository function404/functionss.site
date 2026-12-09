'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaArrowUp } from 'react-icons/fa'
import styles from './BackToTopButton.module.css'

export function BackToTopButton() {
   const [isVisible, setIsVisible] = useState(false)

   const checkScroll = useCallback(() => {
      const projectsElement = document.getElementById('projects')
      let shouldShow = false

      if (projectsElement) {
         const elementTop = projectsElement.getBoundingClientRect().top
         const triggerPoint = window.innerHeight * 0.8
         shouldShow = elementTop < triggerPoint
      } else {
         shouldShow = window.scrollY > 300
      }

      setIsVisible(prev => (prev !== shouldShow ? shouldShow : prev))
   }, [])

   useEffect(() => {
      let frameId: number | null = null

      const onScroll = () => {
         if (frameId !== null) return
         frameId = requestAnimationFrame(() => {
            frameId = null
            checkScroll()
         })
      }

      window.addEventListener('scroll', onScroll, { passive: true })
      checkScroll()

      return () => {
         if (frameId !== null) {
            cancelAnimationFrame(frameId)
         }
         window.removeEventListener('scroll', onScroll)
      }
   }, [checkScroll])

   return (
      <AnimatePresence>
         {isVisible && (
            <motion.a
               href="#header"
               className={styles.backToTopButton}
               initial={{ opacity: 0, scale: 0.8 }}
               animate={{ opacity: 1, scale: 1 }}
               exit={{ opacity: 0, scale: 0.8 }}
               transition={{ duration: 0.2 }}
               aria-label="Voltar ao topo"
               title="Voltar ao topo"
               whileHover={{ scale: 1.15, y:-2 }}
               whileTap={{ scale: 0.9 }}
            >
               <FaArrowUp />
            </motion.a>
         )}
      </AnimatePresence>
   )
}
