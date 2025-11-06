import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

// --- Constants and Configuration ---
const NUM_IMAGES = 40;
const VORTEX_ROTATION_DURATION = 90;

// --- Assets ---
const IMAGE_ASSETS = Array.from({ length: 10 }, (_, i) => `https://picsum.photos/seed/${i * 10 + Date.now()}/200/200`);

// --- Helper Function ---
function random(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

// --- Type Definition ---
interface ImageProperties {
  id: number;
  src: string;
  radius: number;
  initialAngle: number;
  ownRotation: number;
  scale: number;
  animationDuration: number;
  animationDelay: number;
}

// --- Styles ---
const styles: { [key: string]: React.CSSProperties } = {
  main: {
    position: 'relative',
    display: 'flex',
    height: '100vh',
    width: '100vw',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    backgroundColor: '#000000',
  },
  title: {
    zIndex: 10,
    fontSize: '2.5rem',
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
  },
  vortexContainer: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
  imagePlacementContainer: {
    position: 'relative',
    height: '100%',
    width: '100%',
  },
  laneWrapper: {
    position: 'absolute',
    left: '50%',
    top: '50%',
  },
  imageAnimator: {
    position: 'absolute',
  },
  image: {
    height: '8rem',
    width: '8rem',
    borderRadius: '0.375rem',
    objectFit: 'cover',
    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.4), 0 4px 6px -4px rgb(0 0 0 / 0.4)',
  },
};

/**
 * Renders the motion gallery with a "black hole" vortex effect.
 * Images spawn from outside the screen edges and are pulled towards the center.
 */
function VortexGallery() {
  const imageProperties = useMemo<ImageProperties[]>(() => {
    // Calculate a starting radius that is safely off-screen
    const halfDiagonal = Math.sqrt(window.innerWidth ** 2 + window.innerHeight ** 2) / 2;
    
    return Array.from({ length: NUM_IMAGES }).map((_, i) => ({
      id: i,
      src: IMAGE_ASSETS[i % IMAGE_ASSETS.length],
      // Start images from a random point just beyond the screen's edge
      radius: random(halfDiagonal + 50, halfDiagonal + 250),
      initialAngle: random(0, 360),
      ownRotation: random(-45, 45),
      scale: random(0.8, 1.4), // Start with a slightly larger scale range for variety
      animationDuration: random(4, 10), // Slightly faster animation duration
      animationDelay: random(0, 5),    // Reduced delay for a quicker start
    }));
  }, []);

  return (
    <main style={styles.main}>
      <h1 style={styles.title}>
        Capture Worlds In Motion
      </h1>

      <motion.div
        style={styles.vortexContainer}
        animate={{ rotate: 360 }}
        transition={{
          repeat: Infinity,
          duration: VORTEX_ROTATION_DURATION,
          ease: 'linear',
        }}
      >
        <div style={styles.imagePlacementContainer}>
          {imageProperties.map((props) => (
            <div
              key={props.id}
              style={{
                ...styles.laneWrapper,
                transform: `rotate(${props.initialAngle}deg)`,
              }}
            >
              <motion.div
                style={styles.imageAnimator}
                // Initial state: Off-screen, scaled, and visible
                initial={{ x: props.radius, opacity: 1, scale: props.scale }}
                // Animate to: Near the center, scaled down to nothing, and faded out
                animate={{ x: 10, opacity: 0, scale: 0 }}
                transition={{
                  repeat: Infinity,
                  duration: props.animationDuration,
                  delay: props.animationDelay,
                  ease: 'easeIn',
                }}
              >
                <motion.img
                  src={props.src}
                  alt={`Gallery image ${props.id}`}
                  style={{
                    ...styles.image,
                    // Counter-rotate the image so it faces the center
                    transform: `rotate(-${props.initialAngle}deg)`,
                  }}
                  // Add a gentle, independent rotation to each image
                  animate={{ rotate: [0, props.ownRotation, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: props.animationDuration * 0.4,
                    delay: props.animationDelay,
                    ease: 'easeInOut',
                  }}
                />
              </motion.div>
            </div>
          ))}
        </div>
      </motion.div>
    </main>
  );
}

export default VortexGallery;
