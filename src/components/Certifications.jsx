import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { X, Award, ChevronLeft, ChevronRight, Info, Cpu, Wifi, Brain, BarChart2, Radio, Layers, Lightbulb, TrendingUp } from 'lucide-react';

const certificationsData = [
  {
    id: 1,
    title: 'Introduction to the Internet of Things (IoT)',
    university: 'CURTIN UNIVERSITY',
    description: 'Comprehensive introduction to the architecture, hardware components, networking protocols, and real-world application domains of the Internet of Things.',
    certificateImage: '/certification1.jpg',
    tags: ['IoT', 'Embedded', 'edX'],
    num: '01'
  },
  {
    id: 2,
    title: 'Google AI for JavaScript developers with TensorFlow.js',
    university: 'GOOGLE',
    description: 'Advanced client-side machine learning using TensorFlow.js to run model inference, execute transfer learning, and deploy neural networks natively in the browser.',
    certificateImage: '/certification2.jpg',
    tags: ['TensorFlow.js', 'JavaScript', 'AI'],
    num: '02'
  },
  {
    id: 3,
    title: 'Teaching Physical Computing with Raspberry Pi and Python',
    university: 'RASPBERRY PI FOUNDATION',
    description: 'Hands-on hardware control using Python, managing GPIO pins, integrating analogue/digital sensors, and programming physical devices on Raspberry Pi platforms.',
    certificateImage: '/certification3.png',
    tags: ['Raspberry Pi', 'Python', 'Computing'],
    num: '03'
  },
  {
    id: 4,
    title: 'Analyzing Data with Python',
    university: 'IBM',
    description: 'Data preparation, cleaning, visualization, exploratory analytics, and regression model development using standard Python data science libraries (Pandas, Numpy, Scikit-learn).',
    certificateImage: '/certification4.jpg',
    tags: ['Python', 'Data Science', 'Pandas'],
    num: '04'
  },
  {
    id: 5,
    title: 'Open Source and the 5G Transition',
    university: 'THE LINUX FOUNDATION',
    description: 'Exploring software-defined networks (SDN), network functions virtualization (NFV), and open-source infrastructure driving the global transition to 5G.',
    certificateImage: '/certification5.jpg',
    tags: ['5G', 'Networking', 'NFV'],
    num: '05'
  },
  {
    id: 6,
    title: 'IoT System Architecture: Design and Evaluation',
    university: 'WASEDA UNIVERSITY',
    description: 'Architecting scalable, fault-tolerant IoT platforms, detailing edge-fog-cloud topologies, communication bottlenecks, and quantitative system evaluation.',
    certificateImage: '/certification6.jpg',
    tags: ['Architecture', 'System Design', 'Edge'],
    num: '06'
  },
  {
    id: 7,
    title: 'IoT Systems and Industrial Applications with Design Thinking',
    university: 'EPFL',
    description: 'Industrial internet of things (IIoT) platforms, smart sensors, industrial networking security, and human-centric design thinking for IoT products.',
    certificateImage: '/certification7.jpg',
    tags: ['IIoT', 'Design Thinking', 'EPFL'],
    num: '07'
  },
  {
    id: 8,
    title: 'Business Considerations for 5G with Edge, IoT, and AI',
    university: 'THE LINUX FOUNDATION',
    description: 'Analyzing technical and business synergies of combining 5G networks, low-latency edge computing, intelligent IoT deployments, and distributed AI models.',
    certificateImage: '/certification8.jpg',
    tags: ['5G', 'Edge Computing', 'Business'],
    num: '08'
  },
];

const certIcons = {
  1: Wifi,
  2: Brain,
  3: Cpu,
  4: BarChart2,
  5: Radio,
  6: Layers,
  7: Lightbulb,
  8: TrendingUp,
};

const borderColors = ['#FFFF00', '#00D9FF', '#FF00FF', '#00FF00'];

const Certifications = () => {
  const [ref, inView] = useInView({ triggerOnce: false, threshold: 0.1 });
  const [rotationAngle, setRotationAngle] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [selectedCert, setSelectedCert] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  const totalCerts = certificationsData.length;
  const theta = 360 / totalCerts;

  const normalizedAngle = ((rotationAngle % 360) + 360) % 360;
  const activeIdx = Math.round((360 - normalizedAngle) / theta) % totalCerts;
  const activeCert = certificationsData[activeIdx];

  // Screen size detection
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Auto rotation Y-axis like project showcase
  useEffect(() => {
    if (isPaused || selectedCert) return;
    const interval = setInterval(() => {
      setRotationAngle((prev) => prev - theta);
    }, 4000);
    return () => clearInterval(interval);
  }, [isPaused, selectedCert, theta]);

  const handleCardClick = (idx) => {
    if (idx === activeIdx) return;
    const baseTarget = -idx * theta;
    let diff = (baseTarget - rotationAngle) % 360;
    if (diff > 180) diff -= 360;
    if (diff < -180) diff += 360;
    setRotationAngle(rotationAngle + diff);
  };

  const handleLightboxPrev = () => {
    const prevIdx = (activeIdx - 1 + totalCerts) % totalCerts;
    handleCardClick(prevIdx);
    setSelectedCert(certificationsData[prevIdx]);
  };

  const handleLightboxNext = () => {
    const nextIdx = (activeIdx + 1) % totalCerts;
    handleCardClick(nextIdx);
    setSelectedCert(certificationsData[nextIdx]);
  };

  const currentThemeColor = borderColors[activeIdx % borderColors.length];

  return (
    <section id="certifications" className="relative bg-[#0a0a0a] py-28 px-8 md:px-16 overflow-hidden">
      {/* Top Yellow Accent Line */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#FFFF00] opacity-80" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Label */}
        <div ref={ref} className="mb-6">
          <motion.span
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.5 }}
            className="nb-section-tag"
          >
            06 — CREDENTIALS & DEGREES
          </motion.span>
        </div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display font-bold text-white uppercase mb-16 leading-none"
          style={{ fontSize: 'clamp(2.5rem, 7vw, 6rem)' }}
        >
          MY
          <br />
          <span style={{ color: 'transparent', WebkitTextStroke: '3px #FFFF00' }}>CERTIFICATIONS.</span>
        </motion.h2>

        {/* Main Grid: Details on Left, 3D Carousel on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

          {/* RIGHT: Dynamic detail panel (moved right) */}
          <div className="col-span-1 lg:col-span-6 lg:sticky lg:top-28 order-2 lg:order-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCert.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35 }}
                className="bg-[#0a0a0a] p-8 flex flex-col justify-between relative nb-hover-card"
                style={{
                  border: `4px solid ${currentThemeColor}`,
                  boxShadow: `10px 10px 0px ${currentThemeColor}`,
                  '--card-accent': currentThemeColor,
                }}
              >
                {/* Top stripe */}
                <div className="absolute top-0 left-0 right-0 h-1.5" style={{ background: currentThemeColor }} />

                <div className="space-y-6">
                  {/* Issuer Badge */}
                  <span
                    className="font-mono font-bold text-xs tracking-widest uppercase px-3 py-1 inline-block text-[#0a0a0a]"
                    style={{ background: currentThemeColor }}
                  >
                    {activeCert.university}
                  </span>

                  <div className="flex items-center gap-4 flex-wrap">
                    <h3 className="font-display font-bold text-white text-3xl leading-tight">
                      {activeCert.title}
                    </h3>
                    {certIcons[activeCert.id] && (() => {
                      const Icon = certIcons[activeCert.id];
                      return (
                        <motion.div
                          style={{ color: currentThemeColor }}
                          animate={{
                            scale: activeCert.id === 1 || activeCert.id === 4 || activeCert.id === 5 || activeCert.id === 7 ? [1, 1.18, 1] : 1,
                            rotate: activeCert.id === 3 ? [0, 180, 360] : 0,
                            y: activeCert.id === 2 || activeCert.id === 6 || activeCert.id === 8 ? [0, -6, 0] : 0,
                          }}
                          transition={{
                            duration: activeCert.id === 3 ? 4 : 2,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                        >
                          <Icon size={28} className="mt-1" />
                        </motion.div>
                      );
                    })()}
                  </div>

                  {/* Usecase / Overview */}
                  <div className="space-y-1.5">
                    <h4
                      className="font-mono font-bold text-xs tracking-widest uppercase flex items-center gap-2"
                      style={{ color: currentThemeColor }}
                    >
                      <Info size={13} /> CERTIFICATE OVERVIEW
                    </h4>
                    <p className="text-[#f5f0e8]/70 text-sm leading-relaxed">
                      {activeCert.description}
                    </p>
                  </div>

                  {/* Skills Learned */}
                  <div className="space-y-2 pt-4" style={{ borderTop: `2px solid ${currentThemeColor}` }}>
                    <h4
                      className="font-mono font-bold text-xs tracking-widest uppercase flex items-center gap-2"
                      style={{ color: currentThemeColor }}
                    >
                      <Cpu size={13} /> THINGS LEARNED
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {activeCert.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="font-mono text-[10px] font-bold tracking-wider uppercase px-2 py-1"
                          style={{
                            border: `2px solid ${currentThemeColor}`,
                            color: currentThemeColor,
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Lightbox Trigger Button */}
                <div className="flex items-center gap-6 pt-6 mt-6" style={{ borderTop: '2px solid rgba(245,240,232,0.15)' }}>
                  <button
                    className="nb-btn"
                    style={{
                      background: currentThemeColor,
                      borderColor: '#0a0a0a',
                      color: '#0a0a0a'
                    }}
                    onClick={() => setSelectedCert(activeCert)}
                  >
                    VIEW CREDENTIAL
                  </button>
                </div>

                {/* Corner accent */}
                <div
                  className="absolute bottom-0 right-0 w-0 h-0"
                  style={{
                    borderStyle: 'solid',
                    borderWidth: '0 0 40px 40px',
                    borderColor: `transparent transparent ${currentThemeColor} transparent`,
                  }}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* LEFT: Y-axis 3D rotating carousel (moved left) */}
          <div className="col-span-1 lg:col-span-6 order-1 lg:order-1 flex justify-center items-center">
            <div
              className="carousel-container h-[300px] sm:h-[380px]"
              style={{
                '--carousel-radius': isMobile ? '165px' : '230px',
                '--carousel-card-width': isMobile ? '145px' : '205px',
              }}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <div
                className="carousel-3d h-[220px] sm:h-[280px]"
                style={{
                  transform: `rotateY(${rotationAngle}deg)`
                }}
              >
                {certificationsData.map((cert, index) => {
                  const isActive = index === activeIdx;
                  const cardColor = borderColors[index % borderColors.length];

                  // Calculate angular distance
                  let diff = Math.abs(index - activeIdx);
                  if (diff > totalCerts / 2) {
                    diff = totalCerts - diff;
                  }

                  const opacity = isActive ? 1 : Math.max(0.15, 0.7 - diff * 0.25);
                  const filter = isActive ? 'none' : 'blur(1.5px) grayscale(40%)';

                  return (
                    <div
                      key={cert.id}
                      className="carousel-card-3d"
                      style={{
                        transform: `rotateY(${index * theta}deg) translateZ(var(--carousel-radius))`,
                        opacity: opacity,
                        filter: filter,
                        zIndex: totalCerts - diff,
                      }}
                      onClick={() => handleCardClick(index)}
                      onMouseEnter={() => setHoveredIdx(index)}
                      onMouseLeave={() => setHoveredIdx(null)}
                    >
                      <div
                        className="w-full h-full bg-[#0a0a0a] group relative flex flex-col p-6 justify-between transition-all duration-300 select-none text-left"
                        style={{
                          border: `3px solid ${cardColor}`,
                          boxShadow: isActive
                            ? `8px 8px 0px ${cardColor}`
                            : `4px 4px 0px rgba(245,240,232,0.15)`,
                          transform: isActive && hoveredIdx === index ? 'translate(-4px, -4px)' : 'none',
                        }}
                      >
                        <div className="space-y-3">
                          <div className="flex items-center gap-3">
                            <span
                              className="font-mono font-bold text-xs"
                              style={{ color: cardColor }}
                            >
                              {cert.num}
                            </span>
                            <h3
                              className="font-display font-bold text-sm sm:text-base leading-tight text-white line-clamp-3"
                            >
                              {cert.title}
                            </h3>
                          </div>
                          <p className="text-white/50 text-[11px] leading-relaxed line-clamp-3">
                            {cert.description}
                          </p>
                        </div>

                        {/* Accent indicator at the bottom */}
                        <div className="flex justify-between items-center mt-4 pt-3" style={{ borderTop: `2px solid ${cardColor}` }}>
                          <span className="font-mono text-[9px] uppercase tracking-wider text-white/40">
                            CERTIFICATE
                          </span>
                          {certIcons[cert.id] && (() => {
                            const Icon = certIcons[cert.id];
                            return (
                              <motion.div
                                style={{ color: cardColor }}
                                animate={{
                                  scale: cert.id === 1 || cert.id === 4 || cert.id === 5 || cert.id === 7 ? [1, 1.15, 1] : 1,
                                  rotate: cert.id === 3 ? [0, 180, 360] : 0,
                                  y: cert.id === 2 || cert.id === 6 || cert.id === 8 ? [0, -3, 0] : 0,
                                }}
                                transition={{
                                  duration: cert.id === 3 ? 4 : 2,
                                  repeat: Infinity,
                                  ease: "easeInOut"
                                }}
                              >
                                <Icon size={16} />
                              </motion.div>
                            );
                          })()}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Yellow Accent Line */}
      <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#FFFF00] opacity-80" />

      {/* Lightbox Preview Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: 'rgba(10,10,10,0.95)' }}
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="bg-[#1a1a1a] w-[90vw] lg:w-[60vw] p-8 relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <motion.button
                className="absolute top-4 right-4 p-2 z-10 border border-white/20 text-white bg-[#0a0a0a]"
                whileHover={{ 
                  scale: 1.1,
                  borderColor: borderColors[activeIdx % borderColors.length],
                  color: '#0a0a0a',
                  backgroundColor: borderColors[activeIdx % borderColors.length],
                  boxShadow: `0 0 15px ${borderColors[activeIdx % borderColors.length]}`
                }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCert(null)}
              >
                <X size={18} />
              </motion.button>

              {/* Left Arrow Navigation */}
              <motion.button
                className="absolute -left-3 md:-left-16 top-1/2 -translate-y-1/2 p-2.5 z-10 flex items-center justify-center bg-[#0a0a0a] border border-white/20 text-white"
                whileHover={{ 
                  scale: 1.1,
                  borderColor: borderColors[activeIdx % borderColors.length],
                  color: '#0a0a0a',
                  backgroundColor: borderColors[activeIdx % borderColors.length],
                  boxShadow: `0 0 15px ${borderColors[activeIdx % borderColors.length]}`
                }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => {
                  e.stopPropagation();
                  handleLightboxPrev();
                }}
              >
                <ChevronLeft size={20} />
              </motion.button>

              {/* Right Arrow Navigation */}
              <motion.button
                className="absolute -right-3 md:-right-16 top-1/2 -translate-y-1/2 p-2.5 z-10 flex items-center justify-center bg-[#0a0a0a] border border-white/20 text-white"
                whileHover={{ 
                  scale: 1.1,
                  borderColor: borderColors[activeIdx % borderColors.length],
                  color: '#0a0a0a',
                  backgroundColor: borderColors[activeIdx % borderColors.length],
                  boxShadow: `0 0 15px ${borderColors[activeIdx % borderColors.length]}`
                }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => {
                  e.stopPropagation();
                  handleLightboxNext();
                }}
              >
                <ChevronRight size={20} />
              </motion.button>

              <h3 className="font-display font-bold text-white text-2xl mb-1 pr-12">
                {selectedCert.title}
              </h3>
              <p className="font-mono font-bold text-xs tracking-widest uppercase mb-6" style={{ color: borderColors[activeIdx % borderColors.length] }}>
                {selectedCert.university}
              </p>

              <div className="w-full flex justify-center items-center mt-4">
                <img
                  src={selectedCert.certificateImage}
                  alt={selectedCert.title}
                  className="w-full h-auto max-h-[65vh] object-contain"
                  onError={(e) => {
                    e.target.src = 'https://api.dicebear.com/7.x/identicon/svg?seed=' + selectedCert.title;
                  }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certifications;
