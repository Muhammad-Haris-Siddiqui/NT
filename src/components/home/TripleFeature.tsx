import React from "react";
import classes from "./TripleFeature.module.css";
import Image from 'next/image';
import code from '../../../public/icons/code.svg';
import create from "../../../public/icons/edit.svg";
import earth from "../../../public/icons/globe.svg";
import codeIMG from '../../../public/imgs/code.jpg';
import designIMG from "../../../public/imgs/design.jpg";
import deployIMG from "../../../public/imgs/deploy.jpg";

const TripleFeature: React.FC = () => {
  return (
    <section className={classes.section}>
      <div className={classes.feature}>
        <div className={classes["feature-text"]}>
          <Image src={create} alt="Strategy icon" />
          <h2>
            <span>01</span>&nbsp;STRATEGY
          </h2>
          <div className={classes.accent}></div>
          <p>
            Unleash the power of a tailored digital strategy built around your
            business goals. From market positioning to technology roadmaps, we
            transform your vision into a clear, actionable plan for growth.
          </p>
        </div>
        <div className={classes["feature-img-container"]}>
          <Image src={designIMG} alt="" />
        </div>
      </div>
      <div className={classes.feature}>
        <div className={classes["feature-text"]}>
          <Image src={code} alt="Develop icon" />
          <h2>
            <span>02</span>&nbsp;DEVELOP
          </h2>
          <div className={classes.accent}></div>
          <p>
            NT utilizes the latest in web, software, and mobile technologies
            to transform your ideas into powerful, scalable products that
            perform beautifully across every device.
          </p>
        </div>
        <div className={classes["feature-img-container"]}>
          <Image src={codeIMG} alt="" />
        </div>
      </div>
      <div className={classes.feature}>
        <div className={classes["feature-text"]}>
          <Image src={earth} alt="Transform icon" />
          <h2>
            <span>03</span>&nbsp;TRANSFORM
          </h2>
          <div className={classes.accent}></div>
          <p>
            Time to future-proof your business! NT helps you embrace digital
            transformation, modernizing your operations and deploying secure,
            reliable systems protected with SSL encryption that you can grow
            on for years to come.
          </p>
        </div>
        <div className={classes["feature-img-container"]}>
          <Image src={deployIMG} alt="" />
        </div>
      </div>
    </section>
  );
};

export default TripleFeature;
