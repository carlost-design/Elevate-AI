"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

// Floating Paths Component

export function FloatingPaths({ position }: { position: number }) {
  const paths = Array.from({ length: 36 }, (_, i) => ({
    id: i,
    d: `M-${380 - i * 5 * position} -${189 + i * 6}C-${
      380 - i * 5 * position
    } -${189 + i * 6} -${312 - i * 5 * position} ${216 - i * 6} ${
      152 - i * 5 * position
    } ${343 - i * 6}C${616 - i * 5 * position} ${470 - i * 6} ${
      684 - i * 5 * position
    } ${875 - i * 6} ${684 - i * 5 * position} ${875 - i * 6}`,
    // Use deterministic values instead of Math.random()
    duration: 20 + (i % 10), // Consistent values based on index
  }))

  return (
    <div className="absolute inset-0 pointer-events-none">
      <svg
        className="w-full h-full text-slate-950 dark:text-white"
        viewBox="0 0 696 316"
        fill="none"
      >
        {paths.map((path) => (
          <motion.path
            key={path.id}
            d={path.d}
            stroke="currentColor"
            strokeWidth={0.5 + path.id * 0.03}
            strokeOpacity={0.1 + path.id * 0.03}
            initial={{ pathLength: 0.3, opacity: 0.6 }}
            animate={{
              pathLength: 1,
              opacity: [0.3, 0.6, 0.3],
              pathOffset: [0, 1, 0],
            }}
            transition={{
              duration: path.duration,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          />
        ))}
      </svg>
    </div>
  )
}

// Full Landing Page with Background
export function BackgroundPaths() {
  return (
    <div className="relative w-full bg-white dark:bg-neutral-950">
      {/* Animated Background */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <FloatingPaths position={1} />
        <FloatingPaths position={-1} />
      </div>

      <div className="relative z-10">
        {/* Hero Section */}
        <section className="min-h-screen flex flex-col items-center justify-center text-center px-6">
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2 }}
            className="text-5xl sm:text-7xl md:text-8xl font-bold mb-8 tracking-tighter"
          >
            {`Your Landing Page`.split(" ").map((word, wordIndex) => (
              <span
                key={wordIndex}
                className="inline-block mr-4 last:mr-0"
              >
                {word.split("").map((letter, letterIndex) => (
                  <motion.span
                    key={`${wordIndex}-${letterIndex}`}
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      delay: wordIndex * 0.1 + letterIndex * 0.03,
                      type: "spring",
                      stiffness: 150,
                      damping: 25,
                    }}
                    className="inline-block text-transparent bg-clip-text 
                      bg-gradient-to-r from-neutral-900 to-neutral-700/80 
                      dark:from-white dark:to-white/80"
                  >
                    {letter}
                  </motion.span>
                ))}
              </span>
            ))}
          </motion.h1>

          <Button
            variant="ghost"
            className="rounded-xl px-8 py-6 text-lg font-semibold backdrop-blur-md 
              bg-white/95 hover:bg-white/100 dark:bg-black/95 dark:hover:bg-black/100 
              text-black dark:text-white transition-all duration-300 
              border border-black/10 dark:border-white/10 hover:shadow-lg"
          >
            Get Started →
          </Button>
        </section>

        {/* Features Section */}
        <section className="py-32 px-6 max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Features</h2>
          <p className="text-lg text-neutral-600 dark:text-neutral-300 mb-12">
            Showcase your product features and benefits here.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="p-6 bg-white/80 dark:bg-black/40 backdrop-blur-lg rounded-2xl shadow-lg">
              <h3 className="text-2xl font-semibold mb-3">Fast</h3>
              <p>Lightning-fast performance for smooth experiences.</p>
            </div>
            <div className="p-6 bg-white/80 dark:bg-black/40 backdrop-blur-lg rounded-2xl shadow-lg">
              <h3 className="text-2xl font-semibold mb-3">Secure</h3>
              <p>Enterprise-grade security to keep your data safe.</p>
            </div>
            <div className="p-6 bg-white/80 dark:bg-black/40 backdrop-blur-lg rounded-2xl shadow-lg">
              <h3 className="text-2xl font-semibold mb-3">Scalable</h3>
              <p>Built to grow with your business effortlessly.</p>
            </div>
          </div>
        </section>

        {/* Call To Action */}
        <section className="py-32 px-6 max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="mb-8 text-lg text-neutral-600 dark:text-neutral-300">
            Join today and experience the difference.
          </p>
          <Button className="px-10 py-5 text-lg rounded-xl">
            Sign Up Now →
          </Button>
        </section>
      </div>
    </div>
  );
}
