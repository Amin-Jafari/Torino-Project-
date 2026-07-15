import { useState } from "react";
import Image from "next/image";

import styles from "./WhyUs.module.css";

import BackGround from "@/icons/BackGround";
import ArrowLeft from "@/icons/ArrowLeft";
import ArrowRight from "@/icons/ArrowRight";

function WhyUs() {
  const features = [
    {
      title: "بصرفه ترین قیمت",
      desc: "بصرفه ترین و ارزان ترین قیمت تور را از ما بخواهید.",
      image: "/images/discount.png",
    },
    {
      title: "پشتیبانی",
      desc: "پشتیبانی و همراهی ۲۴ ساعته در تمامی مراحل سفر شما.",
      image: "/images/conversation.png",
    },
    {
      title: "رضایت کاربران",
      desc: "رضایت بیش از ۱۰ هزار کاربر از تورهای ما.",
      image: "/images/heart.png",
    },
  ];
  const [slides, setSlides] = useState([
    "/images/slider1.png",
    "/images/slider2.png",
    "/images/slider3.png",
    "/images/slider4.png",
  ]);

  const [currentSlide, setCurrentSlide] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);

  const nextSlide = () => {
    setIsAnimating(true);

    setTimeout(() => {
      setSlides((prev) => [...prev.slice(1), prev[0]]);
      setCurrentSlide((prev) => (prev === 4 ? 1 : prev + 1));

      setIsAnimating(false);
    }, 250);
  };

  const prevSlide = () => {
    setIsAnimating(true);

    setTimeout(() => {
      setSlides((prev) => [prev[3], ...prev.slice(0, 3)]);
      setCurrentSlide((prev) => (prev === 1 ? 4 : prev - 1));

      setIsAnimating(false);
    }, 250);
  };

  return (
    <section className={styles.container}>
      <div className={styles.topSection}>
        <div className={styles.content}>
          <div className={styles.header}>
            <div className={styles.logo}>
              <BackGround />
              <span>؟</span>
            </div>
            <h2 className={styles.title}>
              چرا <span>تورینو</span>؟
            </h2>
          </div>

          <h3 className={styles.subtitle}>تور طبیعت گردی و تاریخی</h3>

          <p className={styles.description}>
            اگر دوست داشته باشید که یک جاذبه طبیعی را از نزدیک ببینید و در دل
            طبیعت چادر بزنید یا در یک اقامتگاه بوم گردی اتاق بگیرید، باید تورهای
            طبیعت گردی را خریداری کنید. اما اگر بخواهید از جاذبه‌های گردشگری و
            آثار تاریخی یک مقصد خاص بازدید کنید، می‌توانید تورهای فرهنگی و
            تاریخی را خریداری کنید.
          </p>
        </div>
        <div className={styles.sliderSection}>
          <div className={styles.slider}>
            {slides.map((image, index) => (
              <div
                key={index}
                className={`
                 ${styles.card}
                 ${styles["card" + index]}
                 ${isAnimating ? styles.animating : ""}
                   `}
              >
                <Image
                  src={image}
                  alt="tour"
                  fill
                  className={styles.image}
                  sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, (max-width: 1200px) 33vw, 280px"
                />
              </div>
            ))}
          </div>
          <div className={styles.sliderControls}>
            <button className={styles.arrow} onClick={prevSlide}>
              <ArrowLeft />
            </button>

            <span className={styles.counter}> 4 / {currentSlide} </span>

            <button className={styles.arrow} onClick={nextSlide}>
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
      <div className={styles.features}>
        {features.map((item) => (
          <div key={item.title} className={styles.feature}>
            <div className={styles.featureImage}>
              <Image src={item.image} alt={item.title} width={80} height={80} />
            </div>
            <div className={styles.featureContent}>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyUs;
