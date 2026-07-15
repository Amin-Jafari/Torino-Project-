export const formatPersianDate = (date) => {
  if (!date) return "-";

  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(date));
};


export const calculateDuration = (startDate, endDate) => {
  if (!startDate || !endDate) return "زمان نامشخص";
  
  try {
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    if (isNaN(start) || isNaN(end)) return "زمان نامشخص";
    
    const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    const nights = Math.max(days - 1, 0);
    
    return `${days} روز و ${nights} شب`;
  } catch (error) {
    console.error("Error calculating duration:", error);
    return "زمان نامشخص";
  }
};
