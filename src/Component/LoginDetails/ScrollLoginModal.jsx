import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Login from './Login';
import styles from '../../Stylesheet/ScrollLoginModal.module.css';

const ROLL_DISTANCE = 205;

export default function ScrollLoginModal({ isOpen, onClose }) {
  // Phases: 'open' | 'pulling' | 'closing'
  const [phase, setPhase] = useState('open');
  const timersRef = useRef([]);

  useEffect(() => {
    if (isOpen) {
      setPhase('open');
    }
    return () => {
      timersRef.current.forEach(clearTimeout);
      timersRef.current = [];
    };
  }, [isOpen]);

  function clearTimers() {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  }

  function triggerRollClose() {
    clearTimers();
    setPhase('closing');
    const t = setTimeout(() => {
      onClose();
    }, 620);
    timersRef.current.push(t);
  }

  function handleThreadPullClose() {
    if (phase !== 'open') return;
    clearTimers();
    setPhase('pulling');

    const t1 = setTimeout(() => {
      setPhase('closing');
    }, 340);

    const t2 = setTimeout(() => {
      onClose();
    }, 960);

    timersRef.current.push(t1, t2);
  }

  const isClosing = phase === 'closing';
  const isPulling = phase === 'pulling';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className={styles.modalOverlay}
          initial={{ opacity: 0 }}
          animate={{ opacity: isClosing ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: isClosing ? 0.45 : 0.3, delay: isClosing ? 0.25 : 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              handleThreadPullClose();
            }
          }}
        >
          <motion.div
            className={styles.scrollStage}
            initial={{ scale: 0.84, opacity: 0 }}
            animate={
              isClosing
                ? { scale: 0.86, opacity: 0 }
                : { scale: 1, opacity: 1 }
            }
            transition={{
              duration: isClosing ? 0.25 : 0.28,
              delay: isClosing ? 0.38 : 0,
              ease: 'easeOut',
            }}
          >
            {/* Parchment body unrolls from center out */}
            <motion.div
              className={styles.parchmentLayer}
              initial={{ clipPath: 'inset(43% 0% 43% 0%)' }}
              animate={{
                clipPath: isClosing
                  ? 'inset(43% 0% 43% 0%)'
                  : 'inset(0% 0% 0% 0%)',
              }}
              transition={{
                duration: isClosing ? 0.48 : 0.62,
                delay: isClosing ? 0.05 : 0.16,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <motion.div
                className={styles.formInner}
                initial={{ opacity: 0, y: 10 }}
                animate={{
                  opacity: isClosing || isPulling ? 0 : 1,
                  y: isClosing ? 6 : 0,
                }}
                transition={{
                  duration: isClosing || isPulling ? 0.18 : 0.35,
                  delay: isClosing || isPulling ? 0 : 0.46,
                }}
              >
                <Login homePage={true} handleModal={triggerRollClose} />
              </motion.div>
            </motion.div>

            {/* Top Scroll Roller */}
            <motion.div
              className={styles.topRoller}
              initial={{ y: ROLL_DISTANCE }}
              animate={{ y: isClosing ? ROLL_DISTANCE : 0 }}
              transition={{
                duration: isClosing ? 0.48 : 0.62,
                delay: isClosing ? 0.05 : 0.16,
                ease: [0.22, 1, 0.36, 1],
              }}
            />

            {/* Bottom Scroll Roller */}
            <motion.div
              className={styles.bottomRoller}
              initial={{ y: -ROLL_DISTANCE }}
              animate={{ y: isClosing ? -ROLL_DISTANCE : 0 }}
              transition={{
                duration: isClosing ? 0.48 : 0.62,
                delay: isClosing ? 0.05 : 0.16,
                ease: [0.22, 1, 0.36, 1],
              }}
            />

            {/* Interactive Real Tassel Close Handle */}
            {!isClosing && (
              <motion.button
                type="button"
                aria-label="Pull scroll thread to close login"
                className={styles.threadCloseBtn}
                onClick={handleThreadPullClose}
                initial={{ opacity: 0 }}
                whileHover={{ rotate: [0, -4, 3, 0], transition: { duration: 0.5 } }}
                animate={
                  isPulling
                    ? {
                        opacity: 1,
                        y: [0, 24, 18],
                        scaleY: [1, 1.18, 1.12],
                        rotate: [0, -4, 2, 0],
                      }
                    : {
                        opacity: 1,
                        y: 0,
                        scaleY: 1,
                        rotate: [0, -1.8, 1.4, 0],
                      }
                }
                transition={
                  isPulling
                    ? { duration: 0.34, ease: [0.22, 1, 0.36, 1] }
                    : {
                        opacity: { delay: 0.55, duration: 0.25 },
                        rotate: { delay: 1.1, duration: 3.4, repeat: Infinity, ease: 'easeInOut' },
                      }
                }
              >
                <span className={styles.threadHint}>மூட நூலை இழுக்கவும்</span>
              </motion.button>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
