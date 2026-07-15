import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/router";
import { DatePicker } from "zaman";

import styles from "./Search.module.css";

import Calendar from "@/icons/Calendar";
import Location from "@/icons/Location";
import GlobalSearch from "@/icons/GlobalSearch";

function Search({ tours = [], onFilter }) {
  const router = useRouter();

  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [dateRange, setDateRange] = useState({
    from: null,
    to: null,
  });
  const [openDropdown, setOpenDropdown] = useState(null);

  const searchRef = useRef(null);

  const origins = [
    ...new Map(
      tours
        .filter((tour) => tour.origin)
        .map((tour) => [tour.origin.id, tour.origin]),
    ).values(),
  ];

  const destinations = [
    ...new Map(
      tours
        .filter((tour) => tour.destination)
        .map((tour) => [tour.destination.id, tour.destination]),
    ).values(),
  ];

  useEffect(() => {
    const closeDropdown = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener("mousedown", closeDropdown);

    return () => document.removeEventListener("mousedown", closeDropdown);
  }, []);

  const selectOrigin = (id) => {
    setOrigin(id);
    setOpenDropdown(null);
  };

  const selectDestination = (id) => {
    setDestination(id);
    setOpenDropdown(null);
  };

  const dateChangeHandler = (range) => {
    setDateRange({
      from: range?.from || null,
      to: range?.to || null,
    });
  };

  const searchHandler = () => {
    const query = {};

    if (origin) query.origin = origin;
    if (destination) query.destination = destination;
    if (dateRange.from)
      query.startDate = dateRange.from.toISOString().split("T")[0];
    if (dateRange.to) query.endDate = dateRange.to.toISOString().split("T")[0];

    router.push({
      pathname: "/",
      query,
    });

    if (onFilter) {
      onFilter({
        destination: destination || "",
        origin: origin || "",
        startDate: dateRange.from,
        endDate: dateRange.to,
      });
    }
  };

  const originName = origins.find((item) => item.id === origin)?.name || "مبدا";
  const destinationName =
    destinations.find((item) => item.id === destination)?.name || "مقصد";

  const formatDate = (date) => {
    if (!date) return "";
    return new Intl.DateTimeFormat("fa-IR").format(date);
  };

    const resetHandler = () => {
    // ریست کردن state‌ها
    setOrigin("");
    setDestination("");
    setDateRange({
      from: null,
      to: null,
    });

    // ریست کردن URL
    router.push({
      pathname: "/",
      query: {},
    });

    // اعمال فیلتر خالی برای نمایش همه تورها
    if (onFilter) {
      onFilter({
        destination: "",
        origin: "",
        startDate: null,
        endDate: null,
      });
    }
  };

  return (
    <div className={styles.searchContainer} ref={searchRef}>
      <div className={styles.flex}>
        <div className={styles.fieldGroup}>
          <div className={styles.field}>
            <Location />
            <div className={styles.dropdown}>
              <button
                type="button"
                className={styles.dropdownButton}
                onClick={() =>
                  setOpenDropdown(openDropdown === "origin" ? null : "origin")
                }
              >
                <span>{originName}</span>
              </button>

              {openDropdown === "origin" && (
                <div className={styles.dropdownMenu}>
                  <div className={styles.dropdownHeader}>پرتردد</div>
                  {origins.map((item) => (
                    <div
                      key={item.id}
                      className={styles.dropdownItem}
                      onClick={() => selectOrigin(item.id)}
                    >
                      <span>{item.name}</span>
                      <Location />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className={styles.divider}></div>

        <div className={styles.fieldGroup}>
          <div className={styles.field}>
            <GlobalSearch />
            <div className={styles.dropdown}>
              <button
                type="button"
                className={styles.dropdownButton}
                onClick={() =>
                  setOpenDropdown(
                    openDropdown === "destination" ? null : "destination",
                  )
                }
              >
                <span>{destinationName}</span>
              </button>

              {openDropdown === "destination" && (
                <div className={styles.dropdownMenu}>
                  <div className={styles.dropdownHeader}>پرتردد</div>
                  {destinations.map((item) => (
                    <div
                      key={item.id}
                      className={styles.dropdownItem}
                      onClick={() => selectDestination(item.id)}
                    >
                      <span>{item.name}</span>
                      <Location />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className={styles.divider}></div>

      <div className={styles.fieldGroup}>
        <div className={styles.field}>
          <div className={styles.datePickerWrapper}>
            <Calendar className={styles.dateIcon} />
            <DatePicker
              range
              value={dateRange}
              accentColor="#28a745"
              round="x3"
              onChange={dateChangeHandler}
              inputAttributes={{
                placeholder: "تاریخ",
                className: styles.dateInput,
              }}
            >
              <div className={styles.dateButton}>
                <span className={styles.dateText}>
                  {dateRange.from && dateRange.to
                    ? `${formatDate(dateRange.from)} - ${formatDate(dateRange.to)}`
                    : "تاریخ"}
                </span>
              </div>
            </DatePicker>
          </div>
        </div>
      </div>

      <div className={styles.divider}></div>

      <div className={styles.buttonGroup}>
        <button className={styles.searchBtn} onClick={searchHandler}>
          جستجو
        </button>
          <button className={styles.resetBtn} onClick={resetHandler}>
          لغو
        </button>
      </div>
    </div>
  );
}

export default Search;
