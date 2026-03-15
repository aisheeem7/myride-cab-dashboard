export type VehicleType = "Auto" | "Sedan" | "SUV";
export type PaymentMode = "UPI" | "Cash" | "Card";
export type TripStatus = "Completed" | "In-Progress" | "Cancelled";

export interface Trip {
  id: string;
  distance: string;
  fare: number;
  pickupZone: string;
  status: TripStatus;
  vehicleType: VehicleType;
  paymentMode: PaymentMode;
  lat: number;
  lng: number;
  timestamp: string;
}

export interface DashboardStats {
  totalRides: number;
  activeDrivers: number;
  driversOnTrip: number;
  revenueToday: number;
  uniquePassengers: number;
  cancelRate: number;
}

export const MOCK_STATS: DashboardStats = {
  totalRides: 12480,
  activeDrivers: 852,
  driversOnTrip: 450,
  revenueToday: 345200,
  uniquePassengers: 9240,
  cancelRate: 4.2,
};

export const RECENT_TRIPS: Trip[] = [
  {
    id: "MR-9901",
    distance: "5.2 km",
    fare: 540,
    pickupZone: "Airport Terminal 1",
    status: "Completed",
    vehicleType: "Sedan",
    paymentMode: "Card",
    lat: 22.6520,
    lng: 88.4463,
    timestamp: new Date().toISOString(),
  },
  {
    id: "MR-9902",
    distance: "2.1 km",
    fare: 210,
    pickupZone: "Park Street",
    status: "In-Progress",
    vehicleType: "Auto",
    paymentMode: "UPI",
    lat: 22.5539,
    lng: 88.3516,
    timestamp: new Date().toISOString(),
  },
  {
    id: "MR-9903",
    distance: "3.7 km",
    fare: 320,
    pickupZone: "Salt Lake Sector V",
    status: "Completed",
    vehicleType: "SUV",
    paymentMode: "UPI",
    lat: 22.5726,
    lng: 88.4338,
    timestamp: new Date().toISOString(),
  },
  {
    id: "MR-9904",
    distance: "1.2 km",
    fare: 150,
    pickupZone: "Howrah Station",
    status: "Cancelled",
    vehicleType: "Auto",
    paymentMode: "Cash",
    lat: 22.5839,
    lng: 88.3426,
    timestamp: new Date().toISOString(),
  },
];