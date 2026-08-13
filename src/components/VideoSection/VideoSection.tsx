import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { useInView } from '../../hooks/useInView';
import { SectionHeading } from '../ui/SectionHeading';
import { VideoModal } from '../VideoModal/VideoModal';

export function VideoSection() {
  const [isOpen, setIsOpen] = useState(false);
  const [ref, isInView] = useInView<HTMLDivElement>({ threshold: 0.2 });

  return (
    <section className="section-padding relative" style={{ background: 'var(--color-warm-white)' }}>
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          title="See the Joy in Every Little Moment"
          subtitle="Watch how our children learn, play and grow in an environment filled with love and laughter."
        />

        <motion.div
          ref={ref}
          className="relative rounded-xl overflow-hidden cursor-pointer group shadow-xl"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          onClick={() => setIsOpen(true)}
        >
          <img
            src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=1000&h=560&fit=crop"
            alt="Children playing and learning - click to watch video"
            className="w-full h-auto object-cover aspect-video transition-transform duration-700 group-hover:scale-105"
            width={1000}
            height={560}
            loading="lazy"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300" />

          {/* Play button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              className="relative"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {/* Pulse ring */}
              <div
                className="absolute inset-0 rounded-full animate-ping opacity-20"
                style={{ background: 'var(--color-coral)' }}
              />
              <div
                className="relative w-20 h-20 rounded-full flex items-center justify-center shadow-2xl"
                style={{ background: 'var(--color-coral)' }}
              >
                <Play className="w-8 h-8 text-white ml-1" fill="white" />
              </div>
            </motion.div>
          </div>

          {/* Label */}
          <div className="absolute bottom-6 left-6">
            <span className="px-4 py-2 rounded-full text-sm font-medium text-white bg-white/20 backdrop-blur-md">
              Play Our Story
            </span>
          </div>
        </motion.div>
      </div>

      <VideoModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        videoUrl="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
        videoType="youtube"
      />
    </section>
  );
}
