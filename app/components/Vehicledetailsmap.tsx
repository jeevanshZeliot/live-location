/* eslint-disable react/prop-types */
"use client";

import { gql } from "@apollo/client";
import { useLazyQuery } from "@apollo/client/react";
import {
  MarkerClusterer,
  SuperClusterAlgorithm,
} from "@googlemaps/markerclusterer";
import { Box, SelectChangeEvent, useTheme } from "@mui/material";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import GoogleMapsProvider from "@/app/components/GoogleMapsProvider";
// import { mapStylesDarkMode, mapStylesLightMode } from "../../../theme";
// import { any } from "../Tracking";
import getCustomMarker from "./TrackingMap/CustomMarker";
import { ClustererIcon, ClustererIconDark } from "./TrackingMap/ClustererIcon";
import LiveTrackingCard from "./TrackingMap/LiveTrackingCard";
import styles from "./TrackingMap/ClustererIcon.module.css";
import { useQueue } from "@uidotdev/usehooks";

export const GET_ALL_GEOFENCES = gql`
  query GetAllClientAreaDetails {
    geofenceData: getAllClientAreaDetails {
      id
      areaName
      createdAt
      geoJson
    }
  }
`;

interface GeofenceData {
  id: number;
  areaName: string;
  createdAt: string;
  geoJson: string;
}

type CustomMarker = ReturnType<typeof getCustomMarker>;

interface MapComponentProps {
  vehicles: any[];
  godsViewToggle: boolean;
  trackOption: string;
  handleTrackOption: (newOption: string | null) => void;
  healthOption: string | null;
  handleHealthOption: (newOption: string | null) => void;
  // selectedVehicleId: string | null;
  selectedVehicle: any | null;
  handleSelectedVehicle: (vehicle: any | null) => void;
  mapViewMode: string;
  mapType?: string | null;
}

const MapComponent = ({
  vehicles,
  godsViewToggle,
  trackOption,
  handleTrackOption,
  healthOption,
  handleHealthOption,
  // selectedVehicleId,
  selectedVehicle,
  handleSelectedVehicle,
  mapViewMode,
  mapType,
}: MapComponentProps) => {
  const mapDivRef = useRef<HTMLDivElement | null>(null);
  const theme = useTheme();

  const map = useRef<google.maps.Map | null>(null);

  const mapStatusBarDiv = useRef<HTMLDivElement | null>(null);
  const healthStatusBarDiv = useRef<HTMLDivElement | null>(null);

  const clusterer = useRef<MarkerClusterer | null>(null);
  const trafficLayer = useRef<google.maps.TrafficLayer | null>(null);
  const markers = useRef<InstanceType<CustomMarker>[]>([]);
  const geofenceCircles = useRef<google.maps.Circle[]>([]);
  const geofencePolygons = useRef<google.maps.Polygon[]>([]);

  const [boundsChanged, setBoundsChanged] = useState(false);

  const [mapFullScreenRecenterDivState, setMapFullScreenRecenterDivState] =
    useState<HTMLDivElement | null>(null);

  const mapLayerOptions = ["Terrain", "Satellite"];
  const [selectedMapLayerOptions, setSelectedMapLayerOptions] = useState([
    "Terrain",
    // "Geofences",
  ]);

  const handleMapLayerOptionsChange = (event: SelectChangeEvent<string[]>) => {
    let options = [];
    if (
      selectedMapLayerOptions.includes("Terrain") &&
      event.target.value.includes("Satellite")
    )
      options = Array.isArray(event.target.value)
        ? event.target.value.filter((option) => option !== "Terrain")
        : [];
    else if (
      selectedMapLayerOptions.includes("Satellite") &&
      event.target.value.includes("Terrain")
    )
      options = Array.isArray(event.target.value)
        ? event.target.value.filter((option) => option !== "Satellite")
        : [];
    else if (
      !event.target.value.includes("Terrain") &&
      !event.target.value.includes("Satellite")
    )
      options = [...selectedMapLayerOptions];
    else {
      options = Array.isArray(event.target.value)
        ? event.target.value
        : [event.target.value];
    }
    if (JSON.stringify(options) !== JSON.stringify(selectedMapLayerOptions))
      setSelectedMapLayerOptions(options);
  };

  const [popupContainerDivState, setPopupContainerDivState] =
    useState<HTMLDivElement | null>(null);
  const [FixedLiveCardContainer, setFixedLiveCardContainer] =
    useState<HTMLDivElement | null>(null);
  const { add, remove, clear, first, last, size, queue } = useQueue<any | null>(
    [selectedVehicle],
  );

  useEffect(() => {
    if (selectedVehicle) {
      add(selectedVehicle);
    }
  }, [selectedVehicle]);

  useEffect(() => {
    map.current = new window.google.maps.Map(mapDivRef.current!, {
      center: { lat: 23, lng: 82 },
      zoom: 5,
      minZoom: 2,
      fullscreenControl: false,
      mapTypeControl: false,
      streetViewControl: false,
      zoomControl: true,
    });

    map.current.addListener("bounds_changed", () => {
      if (
        map.current?.getCenter()?.lat() !== 23 ||
        map.current?.getCenter()?.lng() !== 82 ||
        map.current?.getZoom() !== 5
      )
        setBoundsChanged(true);
      else setBoundsChanged(false);
    });

    mapStatusBarDiv.current = document.createElement("div");
    mapStatusBarDiv.current.style.marginTop = "2.5rem";
    mapStatusBarDiv.current.style.width = "70%";

    healthStatusBarDiv.current = document.createElement("div");
    healthStatusBarDiv.current.style.marginTop = "0rem";
    healthStatusBarDiv.current.style.width = "10%";
    map.current.controls[window.google.maps.ControlPosition.TOP_LEFT].push(
      mapStatusBarDiv.current,
    );
    map.current.controls[window.google.maps.ControlPosition.LEFT_TOP].push(
      healthStatusBarDiv.current,
    );
    const fixedLiveCardContainerDiv = document.createElement("div");
    setFixedLiveCardContainer(fixedLiveCardContainerDiv);

    map.current.controls[window.google.maps.ControlPosition.LEFT_TOP].push(
      fixedLiveCardContainerDiv,
    );

    const MapLayerOptionsDiv = document.createElement("div");

    const mapFullScreenRecenterDiv = document.createElement("div");
    setMapFullScreenRecenterDivState(mapFullScreenRecenterDiv);

    // mapFullScreenRecenterDiv.style.marginRight = "20px";
    mapFullScreenRecenterDiv.style.marginTop = "1rem";
    map.current.controls[window.google.maps.ControlPosition.RIGHT_TOP].push(
      mapFullScreenRecenterDiv,
    );
  }, [theme.palette.mode]);

  useEffect(() => {
    // if (map.current !== null) {
    //   map.current.setCenter({ lat: 23, lng: 82 });
    //   map.current.setZoom(5);
    // }
  }, [trackOption]);

  useEffect(() => {
    if (mapViewMode === "OVERVIEW") {
      const CustomMarker = getCustomMarker(window.google);
      markers.current = vehicles
        .filter((vehicle) => {
          return vehicle.latitude !== null && vehicle.longitude !== null;
        })
        .map((vehicle) => {
          return new CustomMarker({
            // vehicleId: vehicle.uniqueId,
            vehicle,
            mapViewMode,
            map: map.current,
            theme,
            setPopupContainerDivState,
            handleSelectedVehicle,
          });
        });

      const interpolatedRenderer = {
        render: function ({
          count,
          position,
        }: {
          count: number;
          position: google.maps.LatLng;
        }) {
          const svg = window.btoa(ClustererIcon);
          const svgDark = window.btoa(ClustererIconDark);

          return new window.google.maps.Marker({
            position,
            icon: {
              url: `data:image/svg+xml;base64,${theme.palette.mode === "light" ? svg : svgDark}`,
              scaledSize: new window.google.maps.Size(100, 61.36),
              anchor: new window.google.maps.Point(50, 30.68),
            },
            label: {
              text: String(count),
              color: theme.palette.mode === "light" ? "#061B2E" : "#F6F9FC",
              fontSize: "14px",
              className: styles.ClustererIcon,
              // fontFamily: "GeneralSans-Semibold",
            },
            title: `Cluster of ${count} vehicles`,
            zIndex: Number(window.google.maps.Marker.MAX_ZINDEX) + count,
          });
        },
      };

      clusterer.current = new MarkerClusterer({
        renderer: interpolatedRenderer,
        map: map.current,
        markers: markers.current as unknown as google.maps.Marker[],
        algorithm: new SuperClusterAlgorithm({ radius: 200 }),
      });
      return () => {
        if (markers.current !== null)
          markers.current.forEach((marker) => {
            if (marker.infowindow) {
              marker.infowindow.close();
              marker.infowindow = null;
            }
          });
        if (clusterer.current !== null) clusterer.current.clearMarkers();
      };
    }
  }, [mapViewMode, vehicles, theme, handleSelectedVehicle, selectedVehicle]);

  const liveMarker = useRef<InstanceType<CustomMarker> | null>(null);

  useEffect(() => {
    const liveTrack = async () => {
      if (mapViewMode === "LIVE" && selectedVehicle) {
        const CustomMarker = getCustomMarker(window.google);

        if (first && liveMarker.current === null) {
          liveMarker.current = new CustomMarker({
            vehicle: selectedVehicle,
            map: map.current,
            setPopupContainerDivState,
            handleSelectedVehicle,
            mapViewMode,
            theme,
          });

          if (map.current !== null) {
            map.current.panTo(liveMarker.current.position);
            map.current.setZoom(17);
          }
        }

        if (liveMarker.current && queue.length > 0) {
          for (const item of queue) {
            if (item) {
              await liveMarker.current.animate(
                item.trackingStatus,
                {
                  lat: JSON.parse(JSON.stringify(item.latitude)),
                  lng: JSON.parse(JSON.stringify(item.longitude)),
                },
                10000, // You can adjust this based on your need
                theme,
              );

              remove(); // Remove after animation ends.
            }
          }
        }
      }
    };

    liveTrack();
  }, [mapViewMode, theme, queue]);

  useEffect(() => {
    if (
      liveMarker.current !== null &&
      liveMarker.current.uniqueId !== selectedVehicle?.uniqueId
    ) {
      if (liveMarker.current) {
        setPopupContainerDivState(null);
        liveMarker.current.popup?.setMap(null);
        liveMarker.current.polylineLatLng = [];
        liveMarker.current.polyline.setPath([]);
        liveMarker.current.setMap(null);
        liveMarker.current = null;
      }
    }
  }, [selectedVehicle]);

  return (
    <>
      <Box
        component="div"
        ref={mapDivRef}
        id="map"
        className="flex-center-xy"
        style={{ height: "80vh" }}
      />

      {FixedLiveCardContainer !== null &&
        selectedVehicle &&
        createPortal(
          <LiveTrackingCard
            vehicle={selectedVehicle}
            handleSelectedVehicle={handleSelectedVehicle}
            isVehicleDetailCard={true}
            onShareClick={(selectedVehicle) => {}}
            // onShareClick={selectedVehicle}
          />,
          FixedLiveCardContainer,
        )}
    </>
  );
};

const VehicleDetailsMap = ({
  vehicles,
  godsViewToggle,
  trackOption,
  handleTrackOption,
  healthOption,
  handleHealthOption,
  selectedVehicle,
  handleSelectedVehicle,
  mapViewMode,
  mapType,
}: MapComponentProps) => {
  return (
    <GoogleMapsProvider>
      <MapComponent
        trackOption={trackOption}
        godsViewToggle={godsViewToggle}
        vehicles={vehicles}
        handleTrackOption={handleTrackOption}
        healthOption={healthOption}
        handleHealthOption={handleHealthOption}
        selectedVehicle={selectedVehicle}
        handleSelectedVehicle={handleSelectedVehicle}
        mapViewMode={mapViewMode}
        mapType={mapType}
      />
    </GoogleMapsProvider>
  );
};

export default VehicleDetailsMap;
