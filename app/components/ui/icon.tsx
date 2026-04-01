enum LiveVehicleStatus {
  Running = "RUNNING",
  Idle = "IDLE",
  Halt = "HALT",
  NoGPS = "NO_GPS",
  Offline = "OFFLINE",
  Disconnected = "DISCONNECTED",
  NoData = "NO_DATA",
}
type VehicleIconsType = {
  [key in LiveVehicleStatus]: string;
};
export const VEHICLE_ICONS: {
  vehicleType: string;
  icons: VehicleIconsType;
}[] = [
  {
    vehicleType: "Truck",
    icons: {
      RUNNING: "/icons/Running_Vehicle.svg",
      IDLE: "/icons/Idle_Vehicle.svg",
      HALT: "/icons/Halt_Vehicle.svg",
      NO_GPS: "/icons/NoGPS_Vehicle.svg",
      OFFLINE: "/icons/Offline_Vehicle.svg",
      DISCONNECTED: "/icons/Disconnected_Vehicle.svg",
      NO_DATA: "/icons/Disconnected_Vehicle.svg",
    },
  },

  {
    vehicleType: "Bus",
    icons: {
      RUNNING: "/icons/Running_Vehicle.svg",
      IDLE: "/icons/Idle_Vehicle.svg",
      HALT: "/icons/Halt_Vehicle.svg",
      NO_GPS: "/icons/NoGPS_Vehicle.svg",
      OFFLINE: "/icons/Offline_Vehicle.svg",
      DISCONNECTED: "/icons/Disconnected_Vehicle.svg",
      NO_DATA: "/icons/Disconnected_Vehicle.svg",
    },
    //   [LiveVehicleStatus.Running]: GreenBus,
    //   [LiveVehicleStatus.Idle]: YellowBus,
    //   [LiveVehicleStatus.Halt]: RedBus,
    //   [LiveVehicleStatus.NoGPS]: GrayBus,
    //   [LiveVehicleStatus.Offline]: BlackBus,
    //   [LiveVehicleStatus.Disconnected]: GreenBus,
  },
  {
    vehicleType: "Marker",
    icons: {
      RUNNING: "/icons/Running_Vehicle.svg",
      IDLE: "/icons/Idle_Vehicle.svg",
      HALT: "/icons/Halt_Vehicle.svg",
      NO_GPS: "/icons/NoGPS_Vehicle.svg",
      OFFLINE: "/icons/Offline_Vehicle.svg",
      DISCONNECTED: "/icons/Disconnected_Vehicle.svg",
      NO_DATA: "/icons/Disconnected_Vehicle.svg",

      //   [LiveVehicleStatus.Running]: GreenDot,
      //   [LiveVehicleStatus.Idle]: YellowDot,
      //   [LiveVehicleStatus.Halt]: RedDot,
      //   [LiveVehicleStatus.NoGPS]: GrayDot,
      //   [LiveVehicleStatus.Offline]: BlackDot,
      //   [LiveVehicleStatus.Disconnected]: GreenDot,
    },
  },
];
