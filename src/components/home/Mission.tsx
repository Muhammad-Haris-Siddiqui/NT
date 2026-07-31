import React, { useState, useEffect } from "react";
import classes from "./Mission.module.css";
import { useInView } from "react-intersection-observer";

const Feature: React.FC = () => {
  // Intersection Observer pop-up / fade animation
  const [sectionRevealed, setSectionRevealed] = useState<boolean>(false);

  const options = { root: null, threshold: 0.2 };

  const { ref: sectionRef, inView: sectionIsVisible } = useInView(options);

  useEffect(() => {
    if (sectionIsVisible) {
      setSectionRevealed(true);
    }
  }, [sectionIsVisible]);
  return (
    <section
      ref={sectionRef}
      className={`${classes["feature"]} ${
        !sectionRevealed ? classes["hidden"] : ""
      }`}
    >
      <div className={classes["feature-title"]}>
        <h1>
          BUILD WITH <span>PURPOSE</span>
        </h1>
      </div>
      <div className={classes["feature-box"]}>
        <h2>
          <span className="highlight-2">YOUR VISION.</span> OUR CODE.
        </h2>
        <div className={classes.accent}></div>
        <p>
          Scale your business and stay protected with professional, high-impact
          digital solutions. Harnessing strategy and technical expertise, NT
          builds software, web, and mobile experiences that propel your
          business to new heights of success.
        </p>
      </div>
    </section>
  );
};

export default Feature;
