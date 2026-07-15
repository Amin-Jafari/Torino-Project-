import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Image from "next/image";

import Search from "@/modules/home/Search";
import TourCard from "@/modules/home/TourCard";
import WhyUs from "@/modules/home/WhyUs";
import Banner from "@/modules/home/Banner";

import styles from "./HomePage.module.css";

function HomePage({ tour: initialTours }) {
  const router = useRouter();
  const [tours, setTours] = useState(initialTours || []);

  const filterHandler = ({ destination, origin, startDate, endDate }) => {
    let filtered = initialTours || [];

    if (!destination && !origin && !startDate && !endDate) {
      setTours(initialTours || []);
      return;
    }

    if (origin) {
      filtered = filtered.filter((tour) => tour.origin?.id === origin);
    }

    if (destination) {
      filtered = filtered.filter(
        (tour) => tour.destination?.id === destination,
      );
    }

    if (startDate) {
      const start = new Date(startDate);
      filtered = filtered.filter((tour) => new Date(tour.startDate) >= start);
    }

    if (endDate) {
      const end = new Date(endDate);
      filtered = filtered.filter((tour) => new Date(tour.endDate) <= end);
    }

    setTours(filtered);
  };

  useEffect(() => {
    const { destination, origin, startDate, endDate } = router.query;

    if (!destination && !origin && !startDate && !endDate) {
      setTours(initialTours || []);
      return;
    }

    filterHandler({
      destination: destination || "",
      origin: origin || "",
      startDate: startDate ? new Date(startDate) : null,
      endDate: endDate ? new Date(endDate) : null,
    });
  }, [router.query]);

  return (
    <div className={styles.container}>
      <div className={styles.heroImage}>
        <Image
          src="/images/homepage.png"
          alt="HomePage-photo"
          fill
          className={styles.heroImg}
          priority
          sizes="100vw"
        />
      </div>
      <p className={styles.title}>
        <span>تورینو</span> برگزار کننده بهترین تور های داخلی و خارجی
      </p>
      <Search tours={initialTours} onFilter={filterHandler} />
      <TourCard tours={tours} />
      <Banner />
      <WhyUs />
    </div>
  );
}

export default HomePage;
