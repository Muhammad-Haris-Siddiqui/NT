import React, { Fragment, useState, useEffect } from "react";
import classes from "@/styles/Service.module.css";
import Head from "next/head";

const DevelopmentPage: React.FC = () => {
  // Parallax effect for Header
  const [offsetY, setOffsetY] = useState<number>(0);
  const handleScroll = () => {
    setOffsetY(window.pageYOffset);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <Fragment>
      <Head>
        <title>Digital Strategy | NT</title>
        <meta
          name="description"
          content="Digital strategy service page for NT"
        />
      </Head>
      <div className={classes["service-page"]}>
        <header
          className={`${classes["service-hero"]} ${classes["development-hero"]}`}
          style={{ transform: `translateY(${offsetY * 0.5}px)` }}
        >
          <div className={classes["service-hero-overlay"]}>
            <div className={classes["hero-text"]}>
              <h1>Digital Strategy</h1>
              <h2>A Roadmap For Growth</h2>
            </div>
          </div>
        </header>
        <section className={classes["service-section"]}>
          <h1>From Vision To Execution</h1>
          <p>
            At NT, our digital strategy service crafts roadmaps that align
            technology, marketing, and business goals into one cohesive plan.
            Every engagement is more than a set of recommendations; it&apos;s
            a practical investment in your future. Our commitment to
            data-driven planning ensures not just good ideas but measurable
            outcomes, designed for growth today and resilience tomorrow. With
            close attention to your market and a focus on long-term impact,
            we build strategies that put your business in a position to
            thrive and capture lasting opportunities.
          </p>

        </section>
      
      </div>
    </Fragment>
  );
};

export default DevelopmentPage;
