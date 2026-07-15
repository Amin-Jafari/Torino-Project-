const vehicleMap = {
  Bus: "اتوبوس",
  Airplane: "هواپیما",
  Train: "قطار",
  Car: "خودرو",
  Van: "ون",
  Boat: "قایق",
  Ship: "کشتی",
  Helicopter: "هلیکوپتر",
  Bicycle: "دوچرخه",
  Motorcycle: "موتورسیکلت",
    SUV: "شاسی‌بلند",
};

export const getVehicleName = (vehicle) => {
  return vehicleMap[vehicle] || vehicle || "پرواز";
};