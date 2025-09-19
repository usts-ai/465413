import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface StatsCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  title: string;
  duration?: number;
}

const StatsCounter: React.FC<StatsCounterProps> = ({
  value,
  suffix = '',
  prefix = '',
  title,
  duration = 2
}) => {
  const [count, setCount] = useState(0);
  const nodeRef = useRef<HTMLDivElement>(null);
  const countingDone = useRef(false);

  useEffect(() => {
    const node = nodeRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !countingDone.current) {
            let startValue = 0;
            const increment = Math.ceil(value / (duration * 60));
            const timer = setInterval(() => {
              startValue += increment;
              if (startValue >= value) {
                startValue = value;
                clearInterval(timer);
                countingDone.current = true;
              }
              setCount(startValue);
            }, 16);
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [value, duration]);

  return (
    <motion.div
      ref={nodeRef}
      className="text-center"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="flex justify-center items-center mb-2">
        <span className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#007BFF]">{prefix}</span>
        <span className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#007BFF]">{count.toLocaleString()}</span>
        <span className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#007BFF]">{suffix}</span>
      </div>
      <p className="text-gray-600 font-medium">{title}</p>
    </motion.div>
  );
};

export default StatsCounter;
