import React, { Fragment, useState, useEffect } from "react";
import classes from "@/styles/Service.module.css";
import Head from "next/head";

const DesignPage: React.FC = () => {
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
        <title>Web Development | NT</title>
        <meta
          name="description"
          content="Web development service page for NT"
        />
      </Head>
      <div className={classes["service-page"]}>
        <header
          className={`${classes["service-hero"]} ${classes["design-hero"]}`}
          style={{ transform: `translateY(${offsetY * 0.5}px)` }}
        >
          <div className={classes["service-hero-overlay"]}>
            <div className={classes["hero-text"]}>
              <h1>Web Development</h1>
              <h2>Built For Every Device</h2>
            </div>
          </div>
        </header>
        <section className={classes["service-section"]}>
          <h1>From Concept To Launch</h1>
          <p>
            At NT, our web development service transforms your ideas into
            fast, responsive, and accessible websites and web applications.
            We believe in building for scale from day one, no shortcuts, no
            settling. Beyond visual polish, our builds bring measurable
            performance and SEO value, providing a real return on your
            investment. Whether it&apos;s a marketing site, a customer
            portal, or a complex web app, our team ensures every project
            integrates seamlessly with your business, creating a digital
            presence tailored to your unique goals and audience.
          </p>

        </section>
  
      </div>
    </Fragment>
  );
};

export default DesignPage;
