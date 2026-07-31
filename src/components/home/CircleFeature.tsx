import React, { useState, useEffect } from "react";
import classes from "./CircleFeature.module.css";
import Image from "next/image";
import Link from "next/link";
import water from "../../../public/imgs/abstract-style.jpg";
import { useInView } from "react-intersection-observer";

const CircleFeature = () => {
  // Intersection Observer pop-up / fade animation
  const [sectionRevealed, setSectionRevealed] = useState<boolean>(false);

  const options = { root: null, threshold: 0.2 };

  const { ref: sectionRef, inView: sectionIsVisible } = useInView(options);

  useEffect(() => {
    if (sectionIsVisible) {
      setSectionRevealed(true);
    }
  }, [sectionIsVisible]);

  // Parallax effect for Header
  const [offsetY, setOffsetY] = useState(0);
  const handleScroll = () => {
    setOffsetY(window.pageYOffset);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className={classes.section}>
      <div
        ref={sectionRef}
        // className={classes["text-container"]}
        className={`${classes["text-container"]} ${
          !sectionRevealed ? classes["hidden"] : ""
        }`}
      >
        <h1>
          LET <span className="highlight-1">INNOVATION </span>&nbsp;LEAD
        </h1>
        <div className={classes.accent}></div>
        <p>
          NT works with you to accelerate your business through custom
          software, web, and mobile solutions engineered to make a lasting
          impact on your customers.
        </p>
        <Link href="/services" className="button">
          OUR SERVICES
        </Link>
      </div>
      <div className={classes.overlay}>
        <div className={classes.circle}></div>
      </div>
      <Image
        src={water}
        alt="water"
        style={{ transform: `translateY(${240 - offsetY * 0.09}px)` }}
      />
    </section>
  );
};

export default CircleFeature;
