import React, { Fragment, useState } from "react";
import Head from "next/head";
import Image from "next/image";
import classes from "@/styles/About.module.css";
import Hero from '../../components/about/Hero';
import AboutOverlay from '../../components/about/AboutOverlay';
import brock from '../../../public/imgs/BROCK-DALLMAN_PORTRAIT.jpg'

const AboutPage: React.FC = () => {
  return (
    <Fragment>
      <Head>
        <title>About | NT</title>
        <meta name="description" content="About page for NT" />
      </Head>
      <div className={classes["about-page"]}>
        <Hero />
        <section className={classes["about-section"]}>
          <h1>DRIVEN BY DIGITAL INNOVATION</h1>
          <div className={classes.accent}></div>
          <div className={classes["blurb"]}>
            <p>
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Founded
              in 2023, NT has thrived by upholding core values of quality,
              integrity, and innovation. Evolving to meet the demands of our
              fast-paced digital world, we remain committed to delivering
              exceptional software, web, and digital strategy services. With a
              focus on craftsmanship and ethical practices, we build not only
              powerful digital products but enduring relationships with the
              clients we serve. Explore our journey and discover how we
              transform visions into scalable, quality-built realities.
            </p>
            <p>
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;At
              NT, our commitment revolves around you—the customer. Experience
              worry-free projects as we blend technical expertise with
              efficiency, ensuring high-impact results delivered on time.
              Trust us to bring your vision to life, surpassing expectations
              with every detail and deadline met.
            </p>
          </div>
        </section>
        <AboutOverlay />
        <section className={classes["team-section"]}>
          <h1>PERSONNEL</h1>
          <div className={classes.accent}></div>
          <div className={classes["team-member"]}>
            <div className={classes["tm-text"]}>
              <h1>THE NT TEAM</h1>
              <h2>
                Strategists <span>|</span> Developers <span>|</span> Innovators
              </h2>
              <div className={classes["tm-accent"]}></div>
              <p>
                Building and innovating has always been at our core. We draw
                inspiration from every industry and combine it with technical
                expertise to deliver forward-thinking digital solutions. As
                the team behind NT, we love a new challenge and look forward
                to helping you build something extraordinary!
              </p>
            </div>
            <div className={classes["tm-img__container"]}>
              <Image src={brock} alt="NT team member" />
            </div>
          </div>
        </section>
      </div>
    </Fragment>
  );
};

export default AboutPage;
