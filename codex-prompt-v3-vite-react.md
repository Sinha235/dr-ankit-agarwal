# 🎨 Codex Prompt v3 — Vite + React + Tailwind Dermatology Site
### "Garekars MD Skin Clinic" clone with full scroll choreography

> Copy from here down. This is a complete Vite + React + Tailwind project spec.

---

## ⚡ STACK

- **Vite 5+** (React + JSX, no TypeScript unless you prefer)
- **React 18+** with hooks
- **Tailwind CSS v3.4+** (with custom theme config for design tokens)
- **Framer Motion** (for declarative scroll animations — best React DX)
- **GSAP + ScrollTrigger** (for advanced stuff: horizontal scroll, sticky pin, text split)
- **Lenis** (`lenis` package — React-friendly)
- **Swiper.js** (React version, modern alternative to Owl Carousel)
- **react-intersection-observer** (clean IntersectionObserver hook)
- **lucide-react** (modern icon set, replaces Themify)
- **PostCSS + Autoprefixer** (Vite handles automatically)

---

## 🚀 VITE PROJECT SETUP

```bash
npm create vite@latest garekars-skin-clinic -- --template react
cd garekars-skin-clinic
npm install
npm install -D tailwindcss@^3.4 postcss autoprefixer
npx tailwindcss init -p
npm install framer-motion gsap @gsap/react lenis swiper lucide-react react-intersection-observer
npm run dev
```

### File Structure
```
garekars-skin-clinic/
├── public/
│   └── images/                    (static assets go here, referenced as /images/...)
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── ScrollProgress.jsx
│   │   │   ├── SideReservationBar.jsx
│   │   │   └── MobileMenu.jsx
│   │   ├── sections/
│   │   │   ├── Hero.jsx
│   │   │   ├── Marquee.jsx
│   │   │   ├── About.jsx
│   │   │   ├── ServicesCarousel.jsx
│   │   │   ├── ParallaxQuote.jsx
│   │   │   ├── Facilities.jsx
│   │   │   ├── ServicesRows.jsx
│   │   │   ├── HorizontalScrollGallery.jsx
│   │   │   ├── BookingBox.jsx
│   │   │   ├── Testimonials.jsx
│   │   │   ├── CounterStrip.jsx
│   │   │   ├── PricingStack.jsx
│   │   │   ├── BeforeAfter.jsx
│   │   │   ├── News.jsx
│   │   │   └── Instagram.jsx
│   │   └── ui/
│   │       ├── Button.jsx           (butn-dark / butn-light variants)
│   │       ├── SectionTitle.jsx
│   │       ├── Counter.jsx
│   │       ├── RevealOnScroll.jsx   (framer-motion wrapper)
│   │       ├── TextMaskReveal.jsx
│   │       ├── ParallaxImage.jsx
│   │       └── BackToTop.jsx
│   ├── hooks/
│   │   ├── useLenis.js
│   │   ├── useCounter.js
│   │   ├── useScrollProgress.js
│   │   └── useReducedMotion.js
│   ├── lib/
│   │   ├── smoothScroll.js          (lenis init)
│   │   └── gsapSetup.js             (scrolltrigger registration)
│   ├── data/
│   │   ├── services.js
│   │   ├── testimonials.js
│   │   ├── pricing.js
│   │   ├── facilities.js
│   │   └── news.js
│   ├── styles/
│   │   ├── index.css                (tailwind + custom)
│   │   └── fonts.css                (font imports)
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── package.json
```

---

## 🎨 DESIGN TOKENS (Tailwind Config)

### `tailwind.config.js`
```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          primary: '#aa8453',
          hover:   '#ab8a62',
          dark:    '#8e6d45',
          light:   '#e4a853',
          tint:    '#bb925a',
        },
        cream: {
          DEFAULT: '#f8f5f0',
          border:  '#f1eeeb',
        },
        border: {
          light: '#ececec',
        },
        charcoal: {
          DEFAULT: '#272727',
          footer:  '#222222',
        },
        text: {
          primary:   '#222222',
          secondary: '#666666',
          muted:     '#adadad',
        },
      },
      fontFamily: {
        serif:    ['"Gilda Display"', 'serif'],
        condensed:['"Barlow Condensed"', 'sans-serif'],
        sans:     ['"Barlow"', 'sans-serif'],
      },
      fontSize: {
        'hero-h1':      ['55px',  { lineHeight: '1.35', letterSpacing: '15px' }],
        'section-h2':   ['35px',  { lineHeight: '1.25' }],
        'service-h4':   ['32px',  { lineHeight: '1.5' }],
        'card-h5':      ['24px',  { lineHeight: '1.3' }],
        'price':        ['40px',  { lineHeight: '1' }],
        'counter':      ['60px',  { lineHeight: '1' }],
        'label':        ['15px',  { letterSpacing: '3px' }],
        'sub-label':    ['15px',  { letterSpacing: '6px' }],
      },
      spacing: {
        section: '120px',
        'section-mobile': '60px',
      },
      transitionTimingFunction: {
        'reveal':  'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        'expo':    'cubic-bezier(0.77, 0, 0.175, 1)',
        'smooth':  'cubic-bezier(0.5, 0, 0.1, 1)',
      },
      maxWidth: {
        container: '1200px',
      },
      animation: {
        marquee:    'marquee 30s linear infinite',
        pulse:      'pulse 2s infinite',
        'pulse-ring': 'pulseRing 2s infinite',
        bounce:     'bounce 2s infinite',
        rotate:     'rotate 1s infinite linear',
        'ken-burns': 'kenBurns 20s ease-in-out infinite alternate',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to:   { transform: 'translateX(-50%)' },
        },
        pulseRing: {
          '0%':   { transform: 'scale(1)',   opacity: '1' },
          '100%': { transform: 'scale(1.5)', opacity: '0' },
        },
        bounce: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':      { transform: 'translateY(-10px)' },
        },
        rotate: {
          from: { transform: 'rotate(0deg)' },
          to:   { transform: 'rotate(360deg)' },
        },
        kenBurns: {
          from: { transform: 'scale(1)' },
          to:   { transform: 'scale(1.15)' },
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
```

### `src/styles/index.css`
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@import url('https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600&family=Barlow+Condensed:wght@400&family=Gilda+Display&display=swap');

@layer base {
  html { scroll-behavior: auto; }  /* Lenis handles smooth scroll */
  body { @apply font-sans text-text-primary bg-white; }
  ::selection { @apply bg-gold-primary text-white; }
}

@layer components {
  .container-x { @apply max-w-container mx-auto px-6 lg:px-8; }
  .section-padding { @apply py-[120px] lg:py-section; }
  .section-subtitle { @apply text-label uppercase text-gold-primary font-condensed tracking-[6px] mb-2; }
  .section-title    { @apply text-section-h2 font-serif text-text-primary mb-5 leading-tight; }
  
  .butn-dark {
    @apply relative inline-block font-condensed uppercase text-label tracking-[3px] text-white bg-gold-hover 
           px-[22px] py-[13px] overflow-hidden transition-all duration-300;
  }
  .butn-dark::after {
    content: ''; @apply absolute top-0 left-full w-0 h-full bg-charcoal transition-all duration-300;
  }
  .butn-dark:hover::after { @apply left-0 w-full; }
  .butn-dark:hover { @apply text-white; }
  .butn-dark > * { @apply relative z-10; }
  
  .butn-light {
    @apply relative inline-block font-condensed uppercase text-label tracking-[3px] text-white 
           border border-white/50 px-5 py-3 overflow-hidden transition-all duration-300;
  }
  .butn-light::after {
    content: ''; @apply absolute top-0 left-full w-0 h-full bg-white transition-all duration-300;
  }
  .butn-light:hover::after { @apply left-0 w-full; }
  .butn-light:hover { @apply text-charcoal; }
  .butn-light > * { @apply relative z-10; }
}
```

---

## 🪝 HOOKS

### `src/hooks/useLenis.js`
```js
import { useEffect } from 'react';
import Lenis from 'lenis';

export function useLenis() {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;
    
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      smoothTouch: false,
    });
    
    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);
    
    // Anchor links
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', (e) => {
        const target = document.querySelector(a.getAttribute('href'));
        if (target) {
          e.preventDefault();
          lenis.scrollTo(target, { offset: -80 });
        }
      });
    });
    
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);
}
```

### `src/hooks/useCounter.js`
```js
import { useEffect, useRef, useState } from 'react';
import { useInView } from 'react-intersection-observer';

export function useCounter(target, duration = 2000) {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({ threshold: 0.5, triggerOnce: true });
  const startedRef = useRef(false);
  
  useEffect(() => {
    if (!inView || startedRef.current) return;
    startedRef.current = true;
    const startTime = performance.now();
    const isDecimal = target % 1 !== 0;
    const format = (n) => isDecimal ? n.toFixed(1) : Math.floor(n).toLocaleString();
    
    function update(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setCount(target * eased);
      if (progress < 1) requestAnimationFrame(update);
      else setCount(target);
    }
    requestAnimationFrame(update);
  }, [inView, target, duration]);
  
  return { ref, count };
}
```

### `src/hooks/useScrollProgress.js`
```js
import { useEffect, useState } from 'react';

export function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const update = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? window.scrollY / total : 0);
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => window.removeEventListener('scroll', update);
  }, []);
  return progress;
}
```

### `src/hooks/useReducedMotion.js`
```js
import { useEffect, useState } from 'react';
export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return reduced;
}
```

---

## 🧩 REUSABLE COMPONENTS

### `src/components/ui/RevealOnScroll.jsx`
Framer Motion wrapper for all scroll-revealed elements.
```jsx
import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const variants = {
  fadeUp: {
    hidden: { opacity: 0, y: 40 },
    show:   { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] } },
  },
  fadeLeft: {
    hidden: { opacity: 0, x: -60 },
    show:   { opacity: 1, x: 0, transition: { duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] } },
  },
  fadeRight: {
    hidden: { opacity: 0, x: 60 },
    show:   { opacity: 1, x: 0, transition: { duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] } },
  },
  scaleIn: {
    hidden: { opacity: 0, scale: 0.85 },
    show:   { opacity: 1, scale: 1, transition: { duration: 1, ease: [0.25, 0.46, 0.45, 0.94] } },
  },
  clipReveal: {
    hidden: { clipPath: 'inset(0 100% 0 0)' },
    show:   { clipPath: 'inset(0 0 0 0)', transition: { duration: 1.2, ease: [0.77, 0, 0.175, 1] } },
  },
  blurIn: {
    hidden: { opacity: 0, filter: 'blur(10px)', scale: 1.1 },
    show:   { opacity: 1, filter: 'blur(0)', scale: 1, transition: { duration: 1 } },
  },
};

export default function RevealOnScroll({
  children, variant = 'fadeUp', delay = 0, className = '',
  as = 'div', once = true, amount = 0.15, ...props
}) {
  const reduced = useReducedMotion();
  const MotionTag = motion[as] || motion.div;
  
  if (reduced) return <MotionTag className={className} {...props}>{children}</MotionTag>;
  
  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount, margin: '0px 0px -50px 0px' }}
      variants={variants[variant]}
      transition={{ delay }}
      {...props}
    >
      {children}
    </MotionTag>
  );
}

// Stagger container for grids/lists
export function RevealStagger({ children, className = '', staggerDelay = 0.1, amount = 0.15 }) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;
  
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: staggerDelay } },
      }}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({ children, variant = 'fadeUp', className = '' }) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;
  
  return (
    <motion.div className={className} variants={variants[variant]}>
      {children}
    </motion.div>
  );
}
```

### `src/components/ui/TextMaskReveal.jsx`
Character-by-character title reveal.
```jsx
import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function TextMaskReveal({ text, className = '', delay = 0 }) {
  const reduced = useReducedMotion();
  const chars = text.split('');
  
  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.03, delayChildren: delay } },
  };
  const child = {
    hidden: { opacity: 0, y: '100%' },
    show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.5, 0, 0.1, 1] } },
  };
  
  if (reduced) return <span className={className}>{text}</span>;
  
  return (
    <motion.span
      className={`inline-block overflow-hidden ${className}`}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.5 }}
      variants={container}
    >
      {chars.map((c, i) => (
        <span key={i} className="inline-block overflow-hidden align-baseline">
          <motion.span className="inline-block" variants={child}>
            {c === ' ' ? '\u00A0' : c}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
```

### `src/components/ui/Counter.jsx`
```jsx
import { useCounter } from '../../hooks/useCounter';

export default function Counter({ target, suffix = '', prefix = '', className = '' }) {
  const { ref, count } = useCounter(target);
  const isDecimal = target % 1 !== 0;
  const display = isDecimal ? count.toFixed(1) : Math.floor(count).toLocaleString();
  
  return (
    <span ref={ref} className={className}>
      {prefix}{display}{suffix}
    </span>
  );
}
```

### `src/components/ui/ParallaxImage.jsx`
Image with subtle parallax + Ken Burns.
```jsx
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function ParallaxImage({ src, alt, className = '', speed = 0.2, kenBurns = false }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [100 * speed, -100 * speed]);
  
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        style={{ y }}
        className={`w-full h-full object-cover ${kenBurns ? 'animate-ken-burns' : ''}`}
      />
    </div>
  );
}
```

### `src/components/ui/BackToTop.jsx`
```jsx
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronUp } from 'lucide-react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  
  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          whileHover={{ scale: 1.1 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 right-8 z-50 w-12 h-12 rounded-full bg-gold-primary text-white 
                     flex items-center justify-center shadow-lg hover:bg-gold-hover transition-colors"
          aria-label="Back to top"
        >
          <ChevronUp size={24} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
```

---

## 📄 SECTION COMPONENTS

### `src/components/sections/Hero.jsx`
Full-viewport Swiper slider with text mask reveal.
```jsx
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import TextMaskReveal from '../ui/TextMaskReveal';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';

const slides = [
  { img: '/images/hero-1.jpg', sub: 'Welcome to the Dermatology Clinic', title: 'Bring back the beauty and glow of your skin' },
  { img: '/images/hero-2.jpg', sub: 'Advanced Treatments',              title: 'Where Science Meets Skincare' },
  { img: '/images/hero-3.jpg', sub: 'Award-winning Dermatologists',     title: 'Your Journey to Radiant Skin' },
];

export default function Hero() {
  return (
    <section className="relative h-screen w-full">
      <Swiper
        modules={[Autoplay, EffectFade, Pagination]}
        effect="fade"
        loop
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        className="h-full w-full"
      >
        {slides.map((s, i) => (
          <SwiperSlide key={i}>
            <div className="relative h-full w-full">
              <div className="absolute inset-0 bg-black/50 z-10" />
              <img src={s.img} alt="" className="absolute inset-0 w-full h-full object-cover" />
              <div className="relative z-20 h-full flex flex-col items-center justify-center text-center text-white px-6">
                <motion.h4
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                  className="font-condensed uppercase text-label tracking-[6px] mb-5"
                >
                  {s.sub}
                </motion.h4>
                <h1 className="font-serif text-hero-h1 uppercase mb-10 max-w-4xl">
                  <TextMaskReveal text={s.title} delay={0.6} />
                </h1>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2, duration: 0.8 }}
                >
                  <a href="#booking" className="butn-light">
                    <span>Book Appointment</span>
                  </a>
                </motion.div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      
      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 text-white flex flex-col items-center gap-2"
      >
        <span className="font-condensed text-xs tracking-[4px] uppercase">Scroll</span>
        <ChevronDown size={20} />
      </motion.div>
    </section>
  );
}
```

### `src/components/sections/HorizontalScrollGallery.jsx`
The killer effect — pinned horizontal scroll.
```jsx
import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const items = [
  { img: '/images/svc-1.jpg', label: 'HydraFacial' },
  { img: '/images/svc-2.jpg', label: 'Chemical Peel' },
  { img: '/images/svc-3.jpg', label: 'Laser Treatment' },
  { img: '/images/svc-4.jpg', label: 'Anti-Aging' },
  { img: '/images/svc-5.jpg', label: 'Acne Treatment' },
];

export default function HorizontalScrollGallery() {
  const container = useRef(null);
  const reduced = useReducedMotion();
  
  useGSAP(() => {
    if (reduced) return;
    const track = container.current.querySelector('.h-track');
    const distance = track.scrollWidth - window.innerWidth;
    
    gsap.to(track, {
      x: -distance,
      ease: 'none',
      scrollTrigger: {
        trigger: container.current,
        start: 'top top',
        end: () => `+=${distance}`,
        scrub: 1,
        pin: true,
        invalidateOnRefresh: true,
      },
    });
  }, { scope: container });
  
  return (
    <section ref={container} className="relative bg-charcoal overflow-hidden" style={{ height: '400vh' }}>
      <div className="h-track sticky top-0 h-screen flex items-center gap-12 pl-12">
        <div className="flex-shrink-0 max-w-md text-white pr-8">
          <h6 className="section-subtitle text-gold-primary">Our Treatments</h6>
          <h2 className="font-serif text-section-h2 text-white mb-4">Explore Our Signature Services</h2>
          <p className="text-white/70">Scroll to discover →</p>
        </div>
        {items.map((item, i) => (
          <div key={i} className="flex-shrink-0 w-[500px] h-[600px] relative group">
            <img src={item.img} alt={item.label} 
                 className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <h3 className="absolute bottom-8 left-8 font-serif text-card-h5 text-white">{item.label}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
```

### `src/components/sections/PricingStack.jsx`
Sticky stack — each card pins over the previous.
```jsx
import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const plans = [
  { name: 'Essential Glow', price: '4,999',  features: ['Consultation', 'Basic Facial', 'Skin Analysis'], },
  { name: 'Radiance Plus',  price: '9,999',  features: ['Everything in Essential', 'HydraFacial', 'LED Therapy', '3 Follow-ups'] },
  { name: 'Total Renewal',  price: '19,999', features: ['Everything in Plus', 'Chemical Peel', 'Laser Session', '6 Follow-ups', 'Product Kit'] },
];

export default function PricingStack() {
  const container = useRef(null);
  
  useGSAP(() => {
    const cards = gsap.utils.toArray('.pricing-card');
    cards.forEach((card, i) => {
      if (i === cards.length - 1) return;
      ScrollTrigger.create({
        trigger: card,
        start: 'top top',
        end: () => `+=${card.offsetHeight}`,
        pin: true,
        pinSpacing: false,
      });
    });
  }, { scope: container });
  
  return (
    <section ref={container} className="bg-charcoal-footer section-padding relative">
      <div className="container-x text-center mb-16">
        <h6 className="section-subtitle">Our Services</h6>
        <h2 className="section-title text-white">Clinical Treatments</h2>
      </div>
      <div className="container-x max-w-4xl">
        {plans.map((p, i) => (
          <div
            key={i}
            className="pricing-card bg-cream p-10 mb-8 rounded-sm shadow-2xl"
            style={{ zIndex: i + 1 }}
          >
            <h3 className="font-serif text-card-h5 text-text-primary mb-2">{p.name}</h3>
            <p className="font-serif text-price text-gold-primary mb-6">₹{p.price}</p>
            <ul className="space-y-2 mb-6">
              {p.features.map((f, j) => (
                <li key={j} className="flex items-center gap-2 text-text-secondary text-sm">
                  <span className="text-gold-primary">✓</span> {f}
                </li>
              ))}
            </ul>
            <a href="#booking" className="butn-dark"><span>Book Now</span></a>
          </div>
        ))}
      </div>
    </section>
  );
}
```

### `src/components/layout/Navbar.jsx`
Smart navbar — transparent → white on scroll, hide on scroll-down.
```jsx
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Search, ShoppingBag, User } from 'lucide-react';
import MobileMenu from './MobileMenu';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lastScroll, setLastScroll] = useState(0);
  
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 80);
      setHidden(y > lastScroll && y > 200);
      setLastScroll(y);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [lastScroll]);
  
  return (
    <>
      <motion.nav
        animate={{ y: hidden ? '-100%' : '0%' }}
        transition={{ duration: 0.4, ease: 'easeInOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-7'
        }`}
      >
        <div className="container-x flex items-center justify-between">
          <a href="#home" className="font-serif text-2xl text-text-primary">
            Glow<span className="text-gold-primary">Queen</span>
          </a>
          
          <ul className="hidden lg:flex items-center gap-8">
            {links.map(l => (
              <li key={l.href}>
                <a href={l.href} className="font-condensed uppercase text-sm tracking-[2px] 
                                              text-text-primary hover:text-gold-primary transition-colors">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          
          <div className="hidden lg:flex items-center gap-5">
            <button aria-label="Search"><Search size={20} /></button>
            <button aria-label="Cart"><ShoppingBag size={20} /></button>
            <a href="#login" className="font-condensed uppercase text-sm tracking-[2px]">Sign In</a>
            <a href="#signup" className="px-5 py-2 rounded-full bg-charcoal text-white text-sm font-condensed uppercase tracking-[2px]">Sign Up</a>
          </div>
          
          <button onClick={() => setMobileOpen(true)} className="lg:hidden" aria-label="Menu">
            <Menu size={28} />
          </button>
        </div>
      </motion.nav>
      
      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} links={links} />
    </>
  );
}
```

### `src/components/layout/ScrollProgress.jsx`
```jsx
import { motion } from 'framer-motion';
import { useScrollProgress } from '../../hooks/useScrollProgress';

export default function ScrollProgress() {
  const progress = useScrollProgress();
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] bg-gold-primary z-[60] origin-left"
      style={{ scaleX: progress }}
    />
  );
}
```

### `src/components/sections/CounterStrip.jsx`
Parallax bg + counter animations.
```jsx
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Counter from '../ui/Counter';

const stats = [
  { value: 15,    suffix: '+',  label: 'Years Experience' },
  { value: 10000, suffix: '+',  label: 'Happy Patients' },
  { value: 25,    suffix: '+',  label: 'Skin Treatments' },
  { value: 4.9,   suffix: '★',  label: 'Google Rating' },
];

export default function CounterStrip() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-20%', '20%']);
  
  return (
    <section ref={ref} className="relative h-[50vh] overflow-hidden flex items-center">
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(/images/counter-bg.jpg)',
          y,
        }}
      />
      <div className="absolute inset-0 bg-charcoal/80" />
      <div className="container-x relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center text-white">
        {stats.map((s, i) => (
          <div key={i}>
            <div className="font-serif text-counter text-gold-primary mb-2">
              <Counter target={s.value} suffix={s.suffix} />
            </div>
            <div className="font-condensed uppercase text-xs tracking-[3px] text-white/80">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
```

### `src/components/sections/BeforeAfter.jsx`
```jsx
import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import RevealOnScroll from '../ui/RevealOnScroll';

const comparisons = [
  { before: '/images/before-1.jpg', after: '/images/after-1.jpg', label: 'Acne Treatment' },
  { before: '/images/before-2.jpg', after: '/images/after-2.jpg', label: 'Pigmentation' },
];

function ComparisonSlider({ before, after }) {
  const [pos, setPos] = useState(50);
  const ref = useRef(null);
  
  const onMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX || e.touches[0].clientX) - rect.left;
    setPos(Math.max(0, Math.min(100, (x / rect.width) * 100)));
  };
  
  return (
    <div ref={ref} onMouseMove={onMove} onTouchMove={onMove} 
         className="relative aspect-[4/5] overflow-hidden cursor-ew-resize select-none">
      <img src={after} alt="After" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
        <img src={before} alt="Before" className="absolute inset-0 w-full h-full object-cover"
             style={{ width: `${10000 / pos}%`, maxWidth: 'none' }} />
      </div>
      <div className="absolute top-0 bottom-0 w-1 bg-white shadow-lg pointer-events-none"
           style={{ left: `${pos}%`, transform: 'translateX(-50%)' }}>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full 
                        bg-white flex items-center justify-center text-charcoal text-xs font-bold">⇆</div>
      </div>
      <span className="absolute top-4 left-4 bg-black/60 text-white px-3 py-1 text-xs font-condensed uppercase tracking-widest">Before</span>
      <span className="absolute top-4 right-4 bg-gold-primary text-white px-3 py-1 text-xs font-condensed uppercase tracking-widest">After</span>
    </div>
  );
}

export default function BeforeAfter() {
  return (
    <section className="section-padding bg-cream">
      <div className="container-x text-center mb-12">
        <RevealOnScroll><h6 className="section-subtitle">Real Results</h6></RevealOnScroll>
        <RevealOnScroll delay={0.1}><h2 className="section-title">Real Confidence</h2></RevealOnScroll>
      </div>
      <div className="container-x grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {comparisons.map((c, i) => (
          <RevealOnScroll key={i} variant="scaleIn" delay={i * 0.15}>
            <ComparisonSlider before={c.before} after={c.after} />
            <p className="text-center mt-4 font-condensed uppercase text-label tracking-[3px] text-text-secondary">{c.label}</p>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}
```

### `src/components/sections/Marquee.jsx`
```jsx
const text = '★ TRUSTED BY 10,000+ PATIENTS  •  AWARD-WINNING DERMATOLOGISTS  •  GURGAON  •  DELHI  •  ';
export default function Marquee() {
  return (
    <div className="bg-cream py-4 overflow-hidden border-y border-cream-border">
      <div className="flex animate-marquee whitespace-nowrap font-condensed uppercase tracking-[3px] text-sm text-gold-primary">
        <span className="px-8">{text}{text}{text}{text}</span>
        <span className="px-8">{text}{text}{text}{text}</span>
      </div>
    </div>
  );
}
```

### `src/components/sections/About.jsx`
Image with clip reveal + counter stats.
```jsx
import Counter from '../ui/Counter';
import RevealOnScroll, { RevealStagger, RevealItem } from '../ui/RevealOnScroll';

const stats = [
  { value: 15, suffix: '+', label: 'Special Treatments' },
  { value: 25, suffix: '+', label: 'Professional Therapists' },
  { value: 100, suffix: '%', label: 'Herbal Formula' },
];

export default function About() {
  return (
    <section className="section-padding">
      <div className="container-x grid lg:grid-cols-2 gap-12 items-center">
        <RevealOnScroll variant="clipReveal">
          <img src="/images/about.jpg" alt="About us" className="w-full h-[600px] object-cover" />
        </RevealOnScroll>
        <div>
          <RevealOnScroll><h6 className="section-subtitle">About Us</h6></RevealOnScroll>
          <RevealOnScroll delay={0.1}>
            <h2 className="section-title">
              Start Your Skin Journey Today With Trusted Dermatologist & Skin Specialist
            </h2>
          </RevealOnScroll>
          <RevealOnScroll delay={0.2}>
            <p className="text-text-secondary mb-8 leading-relaxed">
              We provide various treatments from head to toe using the best products, advanced technology, and affordable prices.
            </p>
          </RevealOnScroll>
          <RevealStagger className="grid grid-cols-3 gap-6" staggerDelay={0.15}>
            {stats.map((s, i) => (
              <RevealItem key={i} variant="scaleIn" className="text-center">
                <div className="font-serif text-3xl text-gold-primary mb-2">
                  <Counter target={s.value} suffix={s.suffix} />
                </div>
                <div className="font-condensed uppercase text-xs tracking-[2px] text-text-secondary">{s.label}</div>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </div>
    </section>
  );
}
```

### `src/components/sections/ParallaxQuote.jsx`
```jsx
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import TextMaskReveal from '../ui/TextMaskReveal';

export default function ParallaxQuote() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-15%', '15%']);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.1]);
  
  return (
    <section ref={ref} className="relative h-[60vh] overflow-hidden flex items-center justify-center">
      <motion.div className="absolute inset-0 bg-cover bg-center" 
                  style={{ backgroundImage: 'url(/images/quote-bg.jpg)', y, scale }} />
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 container-x text-center text-white">
        <p className="font-serif text-3xl md:text-4xl italic max-w-3xl mx-auto leading-relaxed">
          <TextMaskReveal text={'Your skin is your story. Let us help you write it beautifully.'} />
        </p>
      </div>
    </section>
  );
}
```

### `src/components/sections/ServicesRows.jsx`
Alternating image+text with clip reveal.
```jsx
import RevealOnScroll from '../ui/RevealOnScroll';

const services = [
  { img: '/images/svc-row-1.jpg', label: 'Clinical Skincare', title: 'Advanced HydraFacial Treatment', desc: 'Deep cleansing, hydration, and glow in one session.' },
  { img: '/images/svc-row-2.jpg', label: 'Laser Solutions',   title: 'Painless Laser Hair Removal',    desc: 'Long-lasting smoothness for all skin types.' },
  { img: '/images/svc-row-3.jpg', label: 'Anti-Aging',        title: 'Botox & Filler Specialists',     desc: 'Subtle, natural-looking rejuvenation.' },
];

export default function ServicesRows() {
  return (
    <section className="space-y-0">
      {services.map((s, i) => (
        <div key={i} className={`grid lg:grid-cols-2 min-h-[500px] ${i % 2 ? 'bg-cream' : ''}`}>
          <RevealOnScroll 
            variant="clipReveal" 
            className={`h-[500px] overflow-hidden ${i % 2 ? 'lg:order-2' : ''}`}
          >
            <img src={s.img} alt={s.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
          </RevealOnScroll>
          <RevealOnScroll 
            variant={i % 2 ? 'fadeLeft' : 'fadeRight'} 
            className="flex items-center p-12 lg:p-20"
          >
            <div>
              <h6 className="font-condensed uppercase text-label tracking-[3px] text-gold-primary mb-3">{s.label}</h6>
              <h4 className="font-serif text-service-h4 text-text-primary mb-4">{s.title}</h4>
              <p className="text-text-secondary mb-6">{s.desc}</p>
              <a href="#" className="butn-dark"><span>Learn More</span></a>
            </div>
          </RevealOnScroll>
        </div>
      ))}
    </section>
  );
}
```

### `src/components/sections/ServicesCarousel.jsx`
Swiper-based.
```jsx
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import RevealOnScroll from '../ui/RevealOnScroll';
import 'swiper/css';
import 'swiper/css/navigation';
import { useRef } from 'react';

const services = [
  { img: '/images/svc-c-1.jpg', label: 'Skin Treatments', title: 'Chemical Peel' },
  { img: '/images/svc-c-2.jpg', label: 'Body Care',       title: 'Body Polishing' },
  { img: '/images/svc-c-3.jpg', label: 'Hair Solutions',  title: 'PRP Therapy' },
  { img: '/images/svc-c-4.jpg', label: 'Anti-Aging',      title: 'Thread Lift' },
  { img: '/images/svc-c-5.jpg', label: 'Wellness',        title: 'IV Drip Therapy' },
];

export default function ServicesCarousel() {
  const navRef = useRef(null);
  
  return (
    <section className="section-padding bg-cream">
      <div className="container-x text-center mb-12">
        <RevealOnScroll><h6 className="section-subtitle">Garekars MD</h6></RevealOnScroll>
        <RevealOnScroll delay={0.1}><h2 className="section-title">Explore Services</h2></RevealOnScroll>
      </div>
      <div className="container-x relative">
        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          navigation={{ prevEl: '.svc-prev', nextEl: '.svc-next' }}
          autoplay={{ delay: 4000 }}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          loop
          className="!pb-12"
        >
          {services.map((s, i) => (
            <SwiperSlide key={i}>
              <div className="relative h-[400px] overflow-hidden group cursor-pointer">
                <img src={s.img} alt={s.title}
                     className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent 
                                translate-y-1/3 group-hover:translate-y-0 transition-transform duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h6 className="font-condensed uppercase text-label tracking-[3px] mb-2">{s.label}</h6>
                  <h5 className="font-serif text-card-h5 mb-2">{s.title}</h5>
                  <div className="overflow-hidden max-h-0 group-hover:max-h-20 transition-all duration-500">
                    <a href="#" className="font-condensed uppercase text-label tracking-[3px] text-gold-primary hover:text-gold-light">
                      Read More →
                    </a>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <button className="svc-prev absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-12 h-12 rounded-full 
                           bg-white shadow-lg flex items-center justify-center hover:bg-gold-primary hover:text-white transition-colors">
          <ChevronLeft size={20} />
        </button>
        <button className="svc-next absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-12 h-12 rounded-full 
                           bg-white shadow-lg flex items-center justify-center hover:bg-gold-primary hover:text-white transition-colors">
          <ChevronRight size={20} />
        </button>
      </div>
    </section>
  );
}
```

### `src/components/sections/Testimonials.jsx`
```jsx
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay, EffectFade } from 'swiper/modules';
import { Quote } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';

const testimonials = [
  { text: 'I have a regular schedule to take treatment from GlowQueen. They gave me the best service.', name: 'Sophia Princeton' },
  { text: 'For the past few years I\'ve had a hard time finding the right place. Thank God I found GlowQueen.', name: 'Tamara Jules' },
  { text: 'Professional staff, beautiful clinic, and results that speak for themselves.', name: 'Anika Sharma' },
];

export default function Testimonials() {
  return (
    <section className="section-padding bg-cream">
      <div className="container-x max-w-3xl text-center">
        <Quote className="mx-auto text-gold-primary opacity-30 mb-6" size={60} />
        <Swiper
          modules={[Pagination, Autoplay, EffectFade]}
          effect="fade"
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000 }}
          loop
        >
          {testimonials.map((t, i) => (
            <SwiperSlide key={i}>
              <p className="text-text-secondary text-lg italic leading-relaxed mb-6">"{t.text}"</p>
              <h5 className="font-serif text-card-h5 text-gold-primary">{t.name}</h5>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
```

---

## 🚀 APP WIRING

### `src/App.jsx`
```jsx
import { useLenis } from './hooks/useLenis';
import ScrollProgress from './components/layout/ScrollProgress';
import Navbar from './components/layout/Navbar';
import BackToTop from './components/ui/BackToTop';
import Hero from './components/sections/Hero';
import Marquee from './components/sections/Marquee';
import About from './components/sections/About';
import ServicesCarousel from './components/sections/ServicesCarousel';
import ParallaxQuote from './components/sections/ParallaxQuote';
import ServicesRows from './components/sections/ServicesRows';
import HorizontalScrollGallery from './components/sections/HorizontalScrollGallery';
import Testimonials from './components/sections/Testimonials';
import CounterStrip from './components/sections/CounterStrip';
import PricingStack from './components/sections/PricingStack';
import BeforeAfter from './components/sections/BeforeAfter';
import Footer from './components/layout/Footer';

export default function App() {
  useLenis();
  
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <ServicesCarousel />
        <ParallaxQuote />
        <ServicesRows />
        <HorizontalScrollGallery />
        <Testimonials />
        <CounterStrip />
        <PricingStack />
        <BeforeAfter />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
```

### `src/main.jsx`
```jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

### `index.html`
```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Aurora Skin Clinic — Premium Dermatology in Gurgaon & Delhi</title>
    <meta name="description" content="..." />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

---

## ⚡ VITE OPTIMIZATIONS

### `vite.config.js`
```js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          gsap: ['gsap', '@gsap/react', 'gsap/ScrollTrigger'],
          framer: ['framer-motion'],
          swiper: ['swiper/react', 'swiper/modules'],
        },
      },
    },
  },
});
```

---

## 📦 COMPLETE PACKAGE.JSON DEPENDENCIES

```json
{
  "dependencies": {
    "react": "^18.3.0",
    "react-dom": "^18.3.0",
    "framer-motion": "^11.0.0",
    "gsap": "^3.12.0",
    "@gsap/react": "^2.1.0",
    "lenis": "^1.1.0",
    "swiper": "^11.0.0",
    "lucide-react": "^0.400.0",
    "react-intersection-observer": "^9.10.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.3.0",
    "vite": "^5.3.0",
    "tailwindcss": "^3.4.0",
    "postcss": "^8.4.0",
    "autoprefixer": "^10.4.0"
  }
}
```

---

## ✅ DELIVERY CHECKLIST

- [ ] `npm run dev` works without errors
- [ ] Lenis smooth scroll active on desktop
- [ ] Scroll progress bar at top, gold, animates on scroll
- [ ] Hero: 100vh, Swiper fade, text mask reveal, scroll indicator
- [ ] Marquee: infinite scroll, pauses on hover
- [ ] About: clip-path image reveal + counter stats count up
- [ ] Services carousel: Swiper with custom arrows, hover image zoom
- [ ] Parallax quote: bg image moves with scroll + Ken Burns
- [ ] Services rows: alternating layout, clip reveal on images
- [ ] Horizontal scroll gallery: pins and scrolls horizontally (the killer effect)
- [ ] Testimonials: fade carousel, gold quote icon
- [ ] Counter strip: parallax bg + 4 counters animate
- [ ] Pricing: sticky stack — each card pins over previous
- [ ] Before/after: draggable comparison slider
- [ ] Footer: dark, 4 columns, newsletter input
- [ ] Back-to-top: appears after 400px, scales in
- [ ] Navbar: transparent → white on scroll, hides on scroll down
- [ ] Mobile: hamburger menu slide-in, single column, no horizontal scroll
- [ ] `prefers-reduced-motion` respected — all animations disabled
- [ ] Lighthouse: 90+ on all categories
- [ ] No console errors or warnings
- [ ] `npm run build` produces optimized production bundle

**Use real dermatology copy. Make it feel like a premium editorial site, not a template.**

Build order: setup → design tokens → hooks → reusable UI components → layout components → sections (top to bottom) → wire in App.jsx → responsive pass → performance audit.
