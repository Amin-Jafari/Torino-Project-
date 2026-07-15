import { useState } from "react";
import { useUserTours } from "hooks/queries/useUserTours";
import LoadingSpinner from "components/LoadingSpinner";
import ServerError from "components/ServerError";
import styles from "./MyToursPage.module.css";
import { formatPersianDate } from "@/utils/date";
import { getVehicleName } from "constants/vehicleMap";

import TourTitle from "@/icons/myTour/TourTitle";
import Bus from "@/icons/myTour/Bus";
import Airplane from "@/icons/myTour/Airplane";
import Ship from "@/icons/myTour/Ship";

const getVehicleIcon = (vehicle) => {
  switch (vehicle?.toLowerCase()) {
    case "airplane":
      return <Airplane />;
    case "ship":
      return <Ship />;
    default:
      return <Bus />;
  }
};

function MyToursPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const { data, isLoading, isError, error } = useUserTours();

  if (isLoading) {
    return (
      <div className={styles.container}>
        <LoadingSpinner />
      </div>
    );
  }

  if (isError) {
    console.error("Error fetching user tours:", error);
    return (
      <div className={styles.container}>
        <ServerError />
      </div>
    );
  }

  const tours = data?.data || data || [];

  const filteredTours =
    activeFilter === "all"
      ? tours
      : tours.filter((tour) => {
          const now = new Date();
          const endDate = new Date(tour.endDate);
          const isCompleted = endDate < now;
          const isOngoing = endDate >= now;

          if (activeFilter === "completed") return isCompleted;
          if (activeFilter === "ongoing") return isOngoing;
          return true;
        });

  const renderTourCard = (tour) => {
    const isCompleted = new Date(tour.endDate) < new Date();

    return (
      <div key={tour.id} className={styles.tourCard}>
        <div className={styles.cardHeader}>
          <span
            className={`${styles.statusBadge} ${
              isCompleted ? styles.statusCompleted : styles.statusOngoing
            }`}
          >
            {isCompleted ? "به اتمام رسیده" : "در حال برگزاری"}
          </span>

          <div className={styles.vehicleInfo}>
            <span className={styles.vehicleIcon}>
              {getVehicleIcon(tour.fleetVehicle)}
            </span>
            <span>سفر با {getVehicleName(tour.fleetVehicle)}</span>
          </div>

          <div className={styles.tourTitle}>
            <TourTitle />
            <h4>{tour.title}</h4>
          </div>
        </div>

        <div className={styles.cardBody}>
          <div className={styles.routeInfo}>
            <strong>
              {tour.origin?.name} به {tour.destination?.name}
            </strong>
          </div>

          <div className={styles.infoRow}>
            <span className={styles.dateInfo}>
              <strong>تاریخ مبدا:</strong> {formatPersianDate(tour.startDate)}
            </span>
            <span className={styles.dateInfo}>
              <strong>تاریخ برگشت:</strong> {formatPersianDate(tour.endDate)}
            </span>
          </div>
        </div>

        <div className={styles.priceRow}>
          <div className={styles.tourNumber}>
            <span>شماره تور</span>
            <strong>{tour.id?.slice(0, 8) || "نامشخص"}</strong>
          </div>

          <div className={styles.priceValue}>
            <span className={styles.priceLabel}>مبلغ پرداخت شده</span>
            <strong>
              {tour.price?.toLocaleString("fa-IR") || "۰"} تومان
            </strong>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>تورهای من</h2>
      </div>

      <div className={styles.filterBar}>
        <button
          className={`${styles.filterBtn} ${
            activeFilter === "all" ? styles.active : ""
          }`}
          onClick={() => setActiveFilter("all")}
        >
          همه
        </button>
        <button
          className={`${styles.filterBtn} ${
            activeFilter === "completed" ? styles.active : ""
          }`}
          onClick={() => setActiveFilter("completed")}
        >
          به اتمام رسید
        </button>
        <button
          className={`${styles.filterBtn} ${
            activeFilter === "ongoing" ? styles.active : ""
          }`}
          onClick={() => setActiveFilter("ongoing")}
        >
          در حال برگزاری
        </button>
      </div>

      <div className={styles.toursList}>
        {filteredTours.length === 0 ? (
          <div className={styles.empty}>
            <p>هیچ توری با این وضعیت یافت نشد.</p>
          </div>
        ) : (
          filteredTours.map(renderTourCard)
        )}
      </div>
    </div>
  );
}

export default MyToursPage;