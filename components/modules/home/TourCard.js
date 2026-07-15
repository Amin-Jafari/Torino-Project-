import Image from "next/image";
import Link from "next/link";
import { getVehicleName } from "@/constants/vehicleMap";
import { useEffect, useState } from "react";
import styles from "./TourCard.module.css";
import ArrowDown from "@/icons/ArrowDown";
import ServerError from "components/ServerError";

function TourCard({ tours }) {
  const [showAll, setShowAll] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  if (!Array.isArray(tours) || tours.length === 0) {
    return (
      <div className={styles.empty}>
        <p>هیچ توری برای نمایش وجود ندارد.</p>
      </div>
    );
  }

  if (!tours) {
    return <ServerError />;
  }

  const displayTours = isMobile && !showAll ? tours.slice(0, 4) : tours;
  
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>همه تور ها</h2>
      <div className={styles.grid}>
        {displayTours.map((tour) => (
          <TourCardItem key={tour.id} tour={tour} />
        ))}
      </div>
      {isMobile && tours.length > 4 && (
        <div className={styles.showMoreWrapper}>
          <button
            className={styles.showMoreBtn}
            onClick={() => setShowAll(!showAll)}
          >
            <span className={styles.btnText}>
              {showAll ? "نمایش کمتر" : "مشاهده بیشتر"}
            </span>
            <ArrowDown
              className={`${styles.arrowIcon} ${showAll ? styles.arrowUp : styles.arrowDown}`}
            />
          </button>
        </div>
      )}
    </div>
  );
}

function TourCardItem({ tour }) {
  const title = tour?.title || "تور";
  const imageUrl = tour?.image;
  const price = tour?.price?.toLocaleString() || "۰";
  const vehicle = getVehicleName(tour?.fleetVehicle);

  const getHotelFromOptions = (options) => {
    if (!options || !Array.isArray(options)) return "";

    const hotelOption = options.find((item) => item.includes("ستاره"));
    if (!hotelOption) return "هتل سه ستاره";

    const starMatch = hotelOption.match(/(\d+)/);
    if (starMatch) {
      const stars = parseInt(starMatch[1]);
      return `هتل ${stars} ستاره`;
    }

    return hotelOption;
  };

  const hotel = getHotelFromOptions(tour?.options);

  let month = "";
  let days = 0;

  if (tour?.startDate && tour?.endDate) {
    try {
      const start = new Date(tour.startDate);
      const end = new Date(tour.endDate);
      month = start.toLocaleDateString("fa-IR", { month: "long" });
      days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    } catch (err) {
      console.error("Date error:", err);
    }
  }

  const fullText = `${month} ماه . ${days} روزه - ${vehicle} - ${hotel}`;
  const maxLength = 35;
  const displayText =
    fullText.length > maxLength
      ? fullText.slice(0, maxLength) + "..."
      : fullText;

  return (
    <div className={styles.card}>
      <div className={styles.cardImage}>
        <Image
          src={imageUrl}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className={styles.image}
        />
      </div>

      <div className={styles.cardContent}>
        <h3 className={styles.tourName}>{title}</h3>
        <p className={styles.tourDetails}>{displayText}</p>
        <div className={styles.divider} />
        <div className={styles.cardFooter}>
          <Link href={`/tour/${tour.id}`} className={styles.reserveBtn}>
            رزرو
          </Link>
          <span className={styles.price}>
            {price} <span className={styles.priceName}>تومان</span>
          </span>
        </div>
      </div>
    </div>
  );
}

export default TourCard;
