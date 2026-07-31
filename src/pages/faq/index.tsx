import React, { Fragment, useState, useEffect } from "react";
import Head from "next/head";
import classes from "@/styles/FAQ.module.css";
import Accordian from "../../components/faq/Accordian";

const FaqPage: React.FC = () => {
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
        <title>FAQ | NT</title>
        <meta
          name="description"
          content="Frequently Asked Questions page for NT"
        />
      </Head>
      <div className={classes["faq-page"]}>
        <header
          className={classes["faq-hero"]}
          style={{ transform: `translateY(${offsetY * 0.5}px)` }}
        >
          <div className={classes["hero-overlay"]}>
            <div className={classes["hero-text"]}>
              <h1>FREQUENTLY</h1>
              <h1>ASKED</h1>
              <h1>QUESTIONS</h1>
            </div>
          </div>
        </header>
        <section className={classes["faq-section"]}>
          <Accordian
            content={[
              {
                question: "What services do you provide?",
                answer:
                  "We provide web development, software development, mobile app development, and digital strategy services to help your business scale and succeed online.",
              },
              {
                question:
                  "How long does it take for the average project to be completed?",
                answer:
                  "Timelines vary by project scope and complexity, but most web and software projects are completed within a few weeks to a couple of months.",
              },
              {
                question: "How much does a custom digital solution cost?",
                answer:
                  "Pricing depends on the scope, features, and complexity of your project. Reach out to us for a personalized quote tailored to your business needs.",
              },
              {
                question: "Do you offer ongoing support after launch?",
                answer:
                  "Yes, we offer ongoing maintenance, support, and digital strategy consulting to help your product grow long after launch.",
              },
            ]}
          />
        </section>
      </div>
    </Fragment>
  );
};

export default FaqPage;
