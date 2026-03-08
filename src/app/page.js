"use client";

import {useEffect, useRef} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {useGSAP } from "@gsap/react";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);





export default function Page() {
  const lenisRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: false,
      duration: 0.8, // Balanced speed - smooth but responsive
      easing: (t) => 1 - Math.pow(1 - t, 3), // Smooth cubic easing
      smoothWheel: true,
      smoothTouch: false, // Disable on touch for better mobile performance
    });
    
    lenisRef.current = lenis;
    
    function update(time) {
      lenis.raf(time * 1000);
    }
    
    const handleScroll = () => {
      ScrollTrigger.update();
    };
    
    lenis.on("scroll", handleScroll);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    
    return () => {
      gsap.ticker.remove(update);
      lenis.off("scroll", handleScroll);
      lenis.destroy();
    };
  }, []);

  useGSAP(() => {
    if (!containerRef.current) return;
    
    const sections = gsap.utils.toArray("section", containerRef.current);

    sections.forEach((section, index) => {
      const container = section.querySelector(".container");
      
      // Ensure sections have increasing z-index so they stack correctly
      gsap.set(section, { zIndex: index });

      // Pin each section when it reaches the top
      // pinSpacing: false allows sections to stack on top of each other
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: () => `+=${window.innerHeight}`,
        pin: true,
        pinSpacing: false,
        anticipatePin: 1,
      });

      // Animate the container from right to left (except for the first section)
      // This creates the horizontal sliding effect as the section scrolls into view
      if (index > 0 && container) {
        gsap.fromTo(container,
          { xPercent: 100 },
          {
            xPercent: 0,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "top top",
              scrub: true,
            }
          }
        );
      }
    });
  }, { scope: containerRef });
  
  return (
    <main ref={containerRef}>
      <section className="one">
        <div className="container">
          <div className="col">
            <h1>Entry Point</h1>
          </div>
          <div className="col">
            <p>
              This space introduces an initial idea
              without defining its
              outcome. Forms exist in a state of
              balance, shaped by intention
              rather than urgency. Nothing here
              demands resolution yet,
              allowing interpretation, contrast, and
              continuity to emerge
              naturally over time.
            </p>
          </div>
        </div>
      </section>
      <section className="two">
        <div className="container">
          <div className="img">
            <img src="/img 2.jpg" alt="" />
          </div>
          <h1>Gesture</h1>
          <p>
            This space introduces an initial idea
            without defining its
            outcome. Forms exist in a state of
            balance, shaped by intention
            rather than urgency. Nothing here
            demands resolution yet,
            allowing interpretation, contrast, and
            continuity to emerge
            naturally over time.
          </p>
        </div>
      </section>
      <section className="three">
        <div className="container">
          <div className="img">
            <img src="/img 3.png" alt="" />
          </div>
          <h1>Gesture</h1>
          <p>
            This space introduces an initial idea
            without defining its
            outcome. Forms exist in a state of
            balance, shaped by intention
            rather than urgency. Nothing here
            demands resolution yet,
            allowing interpretation, contrast, and
            continuity to emerge
            naturally over time.
          </p>
        </div>
      </section>
      <section className="four">
        <div className="container">
          <div className="img">
            <img src="/img 4.png" alt="" />
          </div>
          <h1>Gesture</h1>
          <p>
            This space introduces an initial idea
            without defining its
            outcome. Forms exist in a state of
            balance, shaped by intention
            rather than urgency. Nothing here
            demands resolution yet,
            allowing interpretation, contrast, and
            continuity to emerge
            naturally over time.
          </p>
        </div>
      </section>
      <section className="five">
        <div className="container">
          <div className="img">
            <img src="/img 3.png" alt="" />
          </div>
          <h1>Gesture</h1>
          <p>
            This space introduces an initial idea
            without defining its
            outcome. Forms exist in a state of
            balance, shaped by intention
            rather than urgency. Nothing here
            demands resolution yet,
            allowing interpretation, contrast, and
            continuity to emerge
            naturally over time.
          </p>
        </div>
      </section>
      <section className="six">
        <div className="container">
          <div className="img">
            <img src="/img 2.jpg" alt="" />
          </div>
          <h1>Gesture</h1>
          <p>
            This space introduces an initial idea
            without defining its
            outcome. Forms exist in a state of
            balance, shaped by intention
            rather than urgency. Nothing here
            demands resolution yet,
            allowing interpretation, contrast, and
            continuity to emerge
            naturally over time.
          </p>
        </div>
      </section>
      <footer>
        <p>© 2024 by Jae. All rights reserved.</p>
      </footer>
    </main>
  );
}