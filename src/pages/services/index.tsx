import React, { Fragment, useState, useEffect } from "react";
import Head from "next/head";
import classes from "@/styles/Services.module.css";
import Image from "next/image";
import branding from "../../../public/imgs/circle-mosaic.jpg";
import design from "../../../public/imgs/fisheye-world-beach.jpg";
import development from "../../../public/imgs/abstract-stripes.jpg";
import world from "../../../public/imgs/diagonal-lines-bw.jpg";
const ServicesPage: React.FC = () => {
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
        <title>Services | NT</title>
        <meta
          name="description"
          content="Services page for NT"
        />
      </Head>
      <div className={classes["services-page"]}>
        <header
          className={classes["services-hero"]}
          style={{ transform: `translateY(${offsetY * 0.5}px)` }}
        >
          <div className={classes["services-hero-overlay"]}></div>
          <div className={classes["world-container"]}>
            <div className={classes["world-overlay"]}></div>
            <Image src={world} alt="world" />
          </div>
          <div className={classes["hero-text"]}>
            <h1>SERVICES</h1>
            <h2>MOLDING NEW REALITIES</h2>
          </div>
          <div className={classes["bg-circle"]}></div>
        </header>
        <section className={classes["services-section"]}>
          <div className={classes["services-blurb"]}>
            <h1>EXPANDING YOUR SPHERE</h1>
            <div className={classes.accent}></div>
            <p>
              At NT, we believe in crafting digital solutions that resonate
              with your business goals. Our dedicated team sits down with you
              to unravel the essence of your unique vision, ensuring
              tailor-made software, web, and mobile products that captivate
              your audience. We go beyond aesthetics, building technology
              that not only wows your customers but also elevates your online
              presence. Trust us to transform your vision into a scalable
              reality, providing superior digital solutions that reflect the
              true essence of your brand.
            </p>
          </div>
          <div className={classes["service"]}>
            <div className={classes["service__img-container"]}>
              <Image
                src={branding}
                alt="software development"
                className={classes["branding-img"]}
              />
            </div>
            <div className={classes["service__text-container"]}>
              <h1>SOFTWARE DEVELOPMENT</h1>
              <div className={classes.accent}></div>
              <p>
                We craft custom software solutions engineered to meet your
                business goals. From internal tools to full-scale platforms,
                our team builds technology that grows with you, combining
                reliability, security, and performance in every line of code.
              </p>
              {/* <Link href="/services/branding" className="button">
                Learn More
              </Link> */}
            </div>
          </div>

          <div className={`${classes["service"]} ${classes["service-alt"]}`}>
            <div className={classes["service__img-container"]}>
              <Image
                src={design}
                alt="web development"
                className={classes["design-img"]}
              />
            </div>
            <div className={classes["service__text-container"]}>
              <h1>WEB DEVELOPMENT</h1>
              <div className={classes.accent}></div>
              <p>
                Build a robust online presence with our web development
                service. From dynamic websites to complex web applications,
                we use cutting-edge technologies to seamlessly translate your
                unique vision into a stunning, high-performing digital
                experience.
              </p>
              {/* <Link
                href="/services/design"
                className="button"
              >
                Learn More
              </Link> */}
            </div>
          </div>

          <div className={classes["service"]}>
            <div className={classes["service__img-container"]}>
              <Image
                src={development}
                alt="digital strategy"
                className={classes["development-img"]}
              />
            </div>
            <div className={classes["service__text-container"]}>
              <h1>DIGITAL STRATEGY</h1>
              <div className={classes.accent}></div>
              <p>
                Elevate your digital presence with our expert digital
                strategy service. We formulate a tailored roadmap for your
                business, aligning technology, marketing, and growth so every
                investment moves you closer to your goals.
              </p>
              {/* <Link href="/services/development" className="button">
                Learn More
              </Link> */}
            </div>
          </div>
        </section>
      </div>
    </Fragment>
  );
};

export default ServicesPage;
