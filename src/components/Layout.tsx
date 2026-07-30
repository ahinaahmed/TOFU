import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './Header';
import Footer from './Footer';
import { inView, animate } from 'motion';

export default function Layout() {
  const location = useLocation();

  useEffect(() => {
    // Scroll to top on route change
    window.scrollTo(0, 0);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Selector for elements we want to animate globally
    const elementsToAnimate = document.querySelectorAll(
      "section > div > h2, section > div > p, .rounded-\\[24px\\], .rounded-\\[20px\\], .rounded-xl, img:not(header img):not(footer img)"
    );

    let delayQueue = 0;
    let queueTimeout: ReturnType<typeof setTimeout>;
    const cleanups: VoidFunction[] = [];

    if (!prefersReducedMotion) {
      elementsToAnimate.forEach((el) => {
        // Skip elements already animated by framer-motion React components
        if (!el.hasAttribute('data-projection-id') && !el.closest('header') && !el.closest('footer')) {
          const htmlEl = el as HTMLElement;
          // Set initial state
          htmlEl.style.opacity = '0';
          htmlEl.style.transform = 'translateY(20px)';
          htmlEl.style.willChange = 'opacity, transform';
          
          // Observe and animate
          const cleanup = inView(el, (info) => {
            animate(info, 
              { opacity: 1, transform: 'translateY(0px)' }, 
              { duration: 0.6, delay: delayQueue * 0.1, ease: [0.16, 1, 0.3, 1] }
            );
            delayQueue++;
            clearTimeout(queueTimeout);
            queueTimeout = setTimeout(() => { delayQueue = 0; }, 50);
          }, { margin: "-50px" });
          
          cleanups.push(cleanup);
        }
      });
    }

    return () => {
      cleanups.forEach(cleanup => cleanup());
      clearTimeout(queueTimeout);
    };
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
