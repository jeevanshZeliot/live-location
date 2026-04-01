import { VEHICLE_ICONS } from "../ui/icon";
import getCustomPopup from "./CustomPopup";
import { Theme } from "@mui/material";
import React from "react";

enum LiveVehicleStatus {
  Running = "RUNNING",
  Idle = "IDLE",
  Halt = "HALT",
  NoGPS = "NO_GPS",
  Offline = "OFFLINE",
  Disconnected = "DISCONNECTED",
  NoData = "NO_DATA",
}

interface CustomMarkerProps {
  vehicle: any;
  zIndex?: number;
  map: google.maps.Map | null;
  setPopupContainerDivState: (containerDiv: HTMLDivElement) => void;
  mapViewMode: string;
  theme: Theme;
  handleSelectedVehicle: (vehicle: any) => void;
}

type CustomPopup = ReturnType<typeof getCustomPopup>;

const getCustomMarker = (google: typeof window.google) => {
  return class CustomMarker extends google.maps.OverlayView {
    CustomPopup: CustomPopup = getCustomPopup(google);

    heading = 0;
    uniqueId: string;
    status: string;
    vehicleType: string;
    vehicleNumber: string;
    fuelLevelPercentage: number;
    speed: number;
    odometer: number;
    address: string;
    lastUpdated: string;
    visible: boolean;
    position: { lat: number; lng: number };
    polyline: google.maps.Polyline;
    polylineLatLng: { lat: number; lng: number }[];
    popup: InstanceType<CustomPopup> | null | undefined;
    icon: HTMLImageElement;
    containerDiv: HTMLDivElement;
    map: google.maps.Map | null;
    infowindow: google.maps.InfoWindow | null | undefined;
    iconType:
      | {
          vehicleType: string;
          icons: {
            RUNNING: string;
            IDLE: string;
            HALT: string;
            NO_GPS: string;
            OFFLINE: string;
            DISCONNECTED: string;
          };
        }
      | undefined;
    _animId: number = 0;

    constructor({
      vehicle,
      zIndex = 0,
      map = null,
      setPopupContainerDivState,
      mapViewMode = "",
      theme,
      handleSelectedVehicle,
    }: CustomMarkerProps) {
      super();
      this.uniqueId = vehicle.uniqueId;
      this.status = vehicle.trackingStatus;
      this.vehicleType = vehicle.vehicleType || "Truck";
      this.vehicleNumber = vehicle.vehicleNumber;
      this.fuelLevelPercentage = vehicle.fuelLevel || 0;
      this.speed = vehicle.speed || 0;
      this.odometer = vehicle.odometer || 0;
      this.address = vehicle.address || "N/A";
      this.lastUpdated = vehicle.lastOnline;
      this.heading = vehicle.direction ? vehicle.direction : this.heading;
      this.visible = true;
      this.position = {
        lat: vehicle.latitude ? +vehicle.latitude : 0,
        lng: vehicle.longitude ? +vehicle.longitude : 0,
      };
      this.polyline = new google.maps.Polyline({
        geodesic: true,
        strokeOpacity: 1.0,
        strokeWeight: 5,
        map,
      });
      this.polylineLatLng = [{ ...this.position }];
      if (mapViewMode === "LIVE") {
        this.CustomPopup = getCustomPopup(window.google);
        this.popup = new this.CustomPopup({
          position: JSON.parse(JSON.stringify(this.position)),
          setPopupContainerDivState,
          map,
        });
      }
      this.icon = document.createElement("img");
      this.icon.style.height = "3.5rem";
      this.icon.style.width = "3.5rem";
      this.updateIcon(theme);
      this.containerDiv = document.createElement("div");
      this.containerDiv.style.position = "absolute";
      this.containerDiv.style.zIndex = `${zIndex}`;
      this.containerDiv.style.cursor = "pointer";
      this.containerDiv.tabIndex = -1;
      this.containerDiv.appendChild(this.icon);
      this.map = map as null;
      this.setMap(this.map);
      this.containerDiv.addEventListener("click", (event) => {
        if (mapViewMode !== "LIVE" && handleSelectedVehicle)
          handleSelectedVehicle(vehicle);
      });
      // this.containerDiv.addEventListener("mouseenter", () => {
      //   if (mapViewMode !== "LIVE" && !this.infowindow) {
      //     this.infowindow = new google.maps.InfoWindow({
      //       content: `<div style="line-height: 1.5; font-size: 12px;">
      //       <div>Vehicle Number: ${this.vehicleNumber}</div>
      //       <div>Status: ${this.status}</div>
      //       <div>Address: ${this.address}</div>
      //       <div>Speed: ${this.speed} kmph</div>
      //       </div>`,
      //       position: this.position,
      //       pixelOffset: new window.google.maps.Size(
      //         0,
      //         -20 * Math.abs(Math.sin(((90 - this.heading) * Math.PI) / 180)) - 10,
      //       ),
      //     });
      //     this.infowindow.open({ map: this.map });
      //   }
      // });
      // this.containerDiv.addEventListener("mouseleave", () => {
      //   if (mapViewMode !== "LIVE" && this.infowindow) {
      //     this.infowindow.close();
      //     this.infowindow = null;
      //   }
      // });
      this.containerDiv.style.transform = `rotate(${this.heading}deg)`;
      // console.log("Custom Map: ", { vehicle, this: this });
    }

    updateIcon(theme: Theme) {
      this.iconType = VEHICLE_ICONS.find(
        (icon: { vehicleType: string }) =>
          icon.vehicleType.toLowerCase() === this.vehicleType.toLowerCase(),
      );
      // console.log(this.iconType, "vehicle icons");
      if (!this.iconType) this.iconType = VEHICLE_ICONS[0];

      // console.log(this.iconType, "vehicle icons");
      if (this.status === LiveVehicleStatus.Running) {
        // console.log(this.iconType, "vehicle icons 678645");
        // console.log(this.iconType.icons[this.status], "vvvvv");
        this.icon.src = this.iconType.icons[this?.status];
        this.icon.alt = "Running Vehicle";
      } else if (this.status === LiveVehicleStatus.Idle) {
        this.icon.src = this.iconType.icons[this.status];
        this.icon.alt = "Idle Vehicle";
        //console.log(this.iconType, "vehicle icons 678645");
        //console.log(this.iconType.icons[this.status], "vvvvv");
      } else if (this.status === LiveVehicleStatus.Halt) {
        this.icon.src = this.iconType.icons[this.status];
        this.icon.alt = "Halt Vehicle";
      } else if (this.status === LiveVehicleStatus.NoGPS) {
        this.icon.src = this.iconType.icons[this.status];
        this.icon.alt = "No GPS Vehicle";
      } else if (this.status === LiveVehicleStatus.Offline) {
        this.icon.src = this.iconType.icons[this.status];
        this.icon.alt = "Offline Vehicle";
      } else if (theme.palette.mode === "dark") {
        if (this.status === LiveVehicleStatus.Disconnected) {
          this.icon.src = this.iconType.icons[this.status];
          this.icon.alt = "Disconnected Vehicle";
        } else if (this.status === LiveVehicleStatus.NoData) {
          this.icon.src = this.iconType.icons.DISCONNECTED;
          this.icon.alt = "No Data Vehicle";
        }
      } else if (theme.palette.mode === "light") {
        if (this.status === LiveVehicleStatus.Disconnected) {
          this.icon.src = this.iconType.icons[this.status];
          this.icon.alt = "Disconnected Vehicle";
        } else if (this.status === LiveVehicleStatus.NoData) {
          this.icon.src = this.iconType.icons.DISCONNECTED;
          this.icon.alt = "No Data Vehicle";
        }
      }
    }

    updatePolylineColor(theme: Theme) {
      if (this.status === LiveVehicleStatus.Running) {
        this.polyline.setOptions({ strokeColor: "#62C5A8" });
      } else if (this.status === LiveVehicleStatus.Idle) {
        this.polyline.setOptions({ strokeColor: "#FFC259" });
      } else if (this.status === LiveVehicleStatus.Halt) {
        this.polyline.setOptions({ strokeColor: "#FF8082" });
      } else if (this.status === LiveVehicleStatus.NoGPS) {
        this.polyline.setOptions({ strokeColor: "#526475" });
      } else if (this.status === LiveVehicleStatus.Offline) {
        this.polyline.setOptions({ strokeColor: "#7F92A4" });
      } else if (theme.palette.mode === "dark") {
        if (this.status === LiveVehicleStatus.Disconnected) {
          this.polyline.setOptions({ strokeColor: "#F6F9FC" });
        } else if (this.status === LiveVehicleStatus.NoData) {
          this.polyline.setOptions({ strokeColor: "#D8E3E7" });
        }
      } else if (theme.palette.mode === "light") {
        if (this.status === LiveVehicleStatus.Disconnected) {
          this.polyline.setOptions({ strokeColor: "#192E45" });
        } else if (this.status === LiveVehicleStatus.NoData) {
          this.polyline.setOptions({ strokeColor: "#273F5A" });
        }
      }
    }

    onAdd() {
      this.getPanes()?.overlayMouseTarget.appendChild(this.containerDiv);
    }

    onRemove() {
      if (this.containerDiv.parentElement) {
        this.containerDiv.parentElement.removeChild(this.containerDiv);
      }
    }

    draw() {
      const divPosition = this.getProjection().fromLatLngToDivPixel(
        this.position,
      );
      if (divPosition) {
        this.containerDiv.style.left =
          divPosition.x - this.containerDiv.offsetWidth / 2 + "px";
        this.containerDiv.style.top =
          divPosition.y - this.containerDiv.offsetHeight / 2 + "px";
      }
    }

    getPosition() {
      return new google.maps.LatLng(this.position);
    }

    getVisible() {
      return this.visible;
    }

    private _lastUpdateTime?: number;

    private _avgInterval: number = 6000; // expected packet interval

    animate = (
      status: string,
      newPosition: google.maps.LatLngLiteral,
      interval: number,
      theme: Theme,
    ) => {
      return new Promise<void>((resolve) => {
        this.status = status;
        this.updateIcon(theme);
        this.updatePolylineColor(theme);

        // cancel previous animation
        this._animId++;
        const animId = this._animId;

        const start = { ...this.position };
        const end = { ...newPosition };

        const distance =
          window.google.maps.geometry.spherical.computeDistanceBetween(
            start,
            end,
          );

        const hasMoved =
          Math.abs(start.lat - end.lat) >= 0.0001 ||
          Math.abs(start.lng - end.lng) >= 0.0001;

        if (!hasMoved) {
          resolve();
          return;
        }

        // --- ✅ STABLE INTERVAL (EMA smoothing) ---
        const now = Date.now();

        if (this._lastUpdateTime) {
          const delta = now - this._lastUpdateTime;

          // smooth fluctuations
          this._avgInterval = this._avgInterval * 0.85 + delta * 0.15;
        }

        this._lastUpdateTime = now;

        // 🎯 MAIN FIX: long, stable duration (~5–6 sec)
        let duration = this._avgInterval * 0.95;

        // distance tuning (prevents weird speeds)
        if (distance < 5) duration *= 0.6;
        if (distance > 200) duration *= 0.75;

        // clamp
        duration = Math.min(Math.max(duration, 2000), 7000);

        // --- heading ---
        let targetHeading = google.maps.geometry.spherical.computeHeading(
          start,
          end,
        );

        if (targetHeading < 0) targetHeading += 360;

        let currentHeading = this.heading || 0;

        let rotationDelta = targetHeading - currentHeading;
        if (rotationDelta > 180) rotationDelta -= 360;
        if (rotationDelta < -180) rotationDelta += 360;

        const startTime = performance.now();

        const step = (now: number) => {
          if (animId !== this._animId) return; // cancel old animation

          const elapsed = now - startTime;
          let t = Math.min(elapsed / duration, 1);

          // ✅ LINEAR (important for real tracking)
          const easedT = t;

          // --- rotation ---
          const newHeading = currentHeading + rotationDelta * easedT;
          this.heading = (newHeading + 360) % 360;
          this.containerDiv.style.transform = `rotate(${this.heading}deg)`;

          // --- position ---
          const currentPos = {
            lat: start.lat + (end.lat - start.lat) * easedT,
            lng: start.lng + (end.lng - start.lng) * easedT,
          };

          this.position = currentPos;

          // --- map update ---
          if (this.map) {
            const bounds = this.map.getBounds();
            if (bounds && !bounds.contains(currentPos)) {
              this.map.panTo(currentPos);
            }

            this.draw();

            if (this.popup) {
              this.popup.position = currentPos;
              this.popup.draw();
            }
          }

          // --- polyline (only final point) ---
          if (t === 1) {
            this.polylineLatLng.push({ ...end });
            this.polyline.setPath(this.polylineLatLng);
          }

          if (t < 1) {
            requestAnimationFrame(step);
          } else {
            resolve();
          }
        };

        requestAnimationFrame(step);
      });
    };
  };
};

export default getCustomMarker;
