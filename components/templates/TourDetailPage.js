import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/router";
import toast from "react-hot-toast";

import UserTick from "@/icons/detailPageIcons/UserTick";
import Map from "@/icons/detailPageIcons/Map";
import Medal from "@/icons/detailPageIcons/Medal";
import Destination from "@/icons/detailPageIcons/Destination";
import StartTime from "@/icons/detailPageIcons/StartTime";
import EndTime from "@/icons/detailPageIcons/EndTime";
import Transport from "@/icons/detailPageIcons/Transport";
import Profile from "@/icons/detailPageIcons/Profile";
import Security from "@/icons/detailPageIcons/Security";

import { getVehicleName } from "constants/vehicleMap";
import { useAddToBasket } from "hooks/mutations/useAddToBasket";
import { calculateDuration } from "@/utils/date";
import { getCookie } from "@/utils/cookie";
import { useUserTours } from "hooks/queries/useUserTours";

import styles from "./TourDetailPage.module.css";

function TourDetailPage({ tourDetail }) {
  const router = useRouter();
  const { mutate: addToBasket, isPending } = useAddToBasket();
    const { data: userToursData, isLoading: isToursLoading } = useUserTours();
  const [isAdding, setIsAdding] = useState(false);

  const {
    id,
    title,
    availableSeats,
    fleetVehicle,
    image,
    insurance,
    origin,
    price,
    startDate,
    endDate,
  } = tourDetail;

  const features = [
    {
      icon: <UserTick />,
      title: "تورلیدر از مبدا",
    },
    {
      icon: <Map />,
      title: "برنامه سفر",
    },
    {
      icon: <Medal />,
      title: "تضمین کیفیت",
    },
  ];

const userTours = userToursData?.data || userToursData || [];
  const isPurchased = userTours.some((tour) => tour.id === id);

  const startDatePersian = new Date(startDate).toLocaleDateString("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const endDatePersian = new Date(endDate).toLocaleDateString("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const duration = calculateDuration(startDate, endDate);
  const days = duration.split(" ")[0]; 
  const nights = duration.split(" ")[3];

  const vehicle = getVehicleName(fleetVehicle);

  const insuranceText = insurance ? "بیمه ۵۰ هزار دیناری" : "بدون بیمه";

  const capacity = availableSeats || 0;

  const details = [
    {
      icon: <Destination />,
      label: "مبدا",
      value: origin?.name || "نامشخص",
    },
    {
      icon: <StartTime />,
      label: "تاریخ رفت",
      value: startDatePersian,
    },
    {
      icon: <EndTime />,
      label: "تاریخ برگشت",
      value: endDatePersian,
    },
    {
      icon: <Transport />,
      label: "حمل و نقل",
      value: vehicle,
    },
    {
      icon: <Profile />,
      label: " ظرفیت",
      value: `حداکثر ${capacity} نفر`,
    },
    {
      icon: <Security />,
      label: "بیمه",
      value: insuranceText,
    },
  ];

  const addToBasketHandler = () => {
       if (isPurchased) {
      toast.error("شما قبلاً این تور را خریداری کرده‌اید.");
      return;
    }
    const token = getCookie("refreshToken");
    if (!token) {
      toast.error("لطفا وارد حساب کاربری شوید");
      return;
    }
     setIsAdding(true);

    addToBasket(id, {
      onSuccess: () => {
        router.push("/basket");
      },
      onError: (error) => {
        console.error("Error adding to basket", error);
        
     
      }, onSettled: () => {
        setIsAdding(false);
      },
    });
  };

  return (
    <div className={styles.container}>
      <div className={styles.mainSection}>
        <div className={styles.imageWrapper}>
          <Image
            src={image}
            alt={title}
            width={397}
            height={265}
            className={styles.image}
            priority
          />
        </div>
        <div className={styles.info}>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.duration}>
            {days} روز و {nights} شب
          </p>

          <div className={styles.features}>
            {features.map((feature) => (
              <span key={feature.title} className={styles.feature}>
                {feature.icon}
                {feature.title}
              </span>
            ))}
          </div>
          <div className={styles.reserve}>
            <div className={styles.price}>
              <span className={styles.priceAmount}>
                {price?.toLocaleString("fa-IR") || "۰"}
              </span>

              <span className={styles.currency}>تومان</span>
            </div>
           {isPurchased ? (
              <button
                className={`${styles.button} ${styles.purchased}`}
                disabled
              >
                 خریداری شده
              </button>
            ) : (
              <button
                className={`${styles.button} ${isAdding || isPending ? styles.loading : ""}`}
                onClick={addToBasketHandler}
                disabled={isAdding || isPending}
              >
                {isAdding || isPending ? "در حال افزودن..." : "رزرو و خرید"}
              </button>
            )}
          </div>
        </div>
      </div>

      <div className={styles.detailsSection}>
        <div className={styles.detailsFlex}>
          {details.map((detail) => (
            <div key={detail.label} className={styles.detailItem}>
              <span className={styles.detailLabel}>
                {detail.icon}
                {detail.label}
              </span>
              <span className={styles.detailValue}>{detail.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TourDetailPage;
