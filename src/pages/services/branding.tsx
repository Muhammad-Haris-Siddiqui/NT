import React, { Fragment, useState, useEffect } from "react";
import classes from "@/styles/Service.module.css";
import Head from "next/head";
import Image from "next/image";
import Slider from "../../components/gallery/Slider";

const BrandingPage: React.FC = () => {
  // Parallax effect for Header
  const [offsetY, setOffsetY] = useState<number>(0);
  const handleScroll = () => {
    setOffsetY(window.pageYOffset);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Image Slider
  const [sliderVisible, setSliderVisible] = useState<boolean>(false);
  const [selectedImage, setSelectedImage] = useState<string>("");

  const toggleSliderVisibilityHandler = function () {
    setSliderVisible((prevstate) => !prevstate);
  };

  const imageClickHandler = function (event: React.MouseEvent<HTMLDivElement>) {
    const image = event.currentTarget.dataset!.image || "";

    setSelectedImage(image);
    toggleSliderVisibilityHandler();
  };
  return (
    <Fragment>
      <Head>
        <title>Software Development | NT</title>
        <meta
          name="description"
          content="Software development service page for NT"
        />
      </Head>
      <div className={classes["service-page"]}>
        <header
          className={`${classes["service-hero"]} ${classes["branding-hero"]}`}
          style={{ transform: `translateY(${offsetY * 0.5}px)` }}
        >
          <div className={classes["service-hero-overlay"]}>
            <div className={classes["hero-text"]}>
              <h1>Software Development</h1>
              <h2>Engineered To Scale</h2>
            </div>
          </div>
        </header>
        <section className={classes["service-section"]}>
          <h1>Build Technology That Grows With You</h1>
          <p>
            At NT, our software development service turns your business
            logic into secure, scalable systems, whether that&apos;s a custom
            internal tool, a SaaS platform, or an enterprise integration. Our
            engineers combine deep technical expertise with agile delivery to
            ship reliable software on time. We ensure every system we build
            enhances your efficiency, security, and long-term growth,
            creating technology that reflects your business&apos;s unique
            operations and ambitions.
          </p>
        </section>
    
      </div>
    </Fragment>
  );
};

export default BrandingPage;
