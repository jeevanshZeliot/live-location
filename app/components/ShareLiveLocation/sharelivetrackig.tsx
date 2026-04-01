"use client";

import { Box, Typography, Paper, Grid } from "@mui/material";

import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useTheme } from "@mui/material";

import GoogleMapsProvider from "@/app/components/GoogleMapsProvider";
import VehicleDetailsMap from "../Vehicledetailsmap";
import moment from "moment";
import { getTrackingStatusDisplayParams } from "@/app/utils/utils";
export default function StyledTrackingPage({
  vehicleData,
  expiration,
}: {
  vehicleData: any;
  expiration: moment.Moment;
}) {
  console.log("----------vehicleData", vehicleData);
  const vehicleNumber =
    vehicleData?.vehicleRegistrationNumber ||
    vehicleData?.uniqueId.split("_")[1] ||
    "N/A";
  const theme = useTheme();

  // function getSignalCategory(gpsSignal: number) {
  //   const basePath = "../../assets/icons/signal/";

  //   if (gpsSignal >= 28 && gpsSignal <= 32) {
  //     return signal5;
  //   } else if (gpsSignal >= 23 && gpsSignal <= 27) {
  //     return signal4;
  //   } else if (gpsSignal >= 17 && gpsSignal <= 22) {
  //     return signal3;
  //   } else if (gpsSignal >= 11 && gpsSignal <= 16) {
  //     return signal2;
  //   } else if (gpsSignal >= 1 && gpsSignal <= 10) {
  //     return signal1;
  //   } else {
  //     return signal1; // fallback or unknown value
  //   }
  // }

  const {
    text: statusText,
    textColor: statusTextColor,
    backgroundColor: statusBackgroundColor,
  } = getTrackingStatusDisplayParams(theme, vehicleData.trackingStatus);

  const formattedExpiry = expiration.format("DD/MM/YYYY hh:mm A");

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" }, // stack on mobile, row on desktop
        minHeight: "100vh",
        bgcolor: "#f4f6f8",
        position: "relative",
      }}
    >
      {/* Validity Frame */}
      <Box
        sx={{
          position: "absolute",
          top: { xs: "12px", md: "24px" },
          right: { xs: "12px", md: "24px" },
          px: 2,
          py: 1,
          border: "1px solid #000000",
          borderRadius: "8px",
          backgroundColor: "#fff",
          zIndex: 10,
          maxWidth: { xs: "90%", md: "389px" },
        }}
      >
        <Typography
          sx={{
            fontFamily: "Manrope",
            fontWeight: 600,
            fontSize: { xs: "14px", md: "20px" },
            lineHeight: "100%",
            letterSpacing: "0.2px",
            color: "#000",
            textAlign: "center",
          }}
        >
          <Box
            component="span"
            sx={{
              color: "red",
              fontSize: { xs: "16px", md: "24px" },
              fontWeight: 600,
              display: "inline",
            }}
          >
            *
          </Box>
          Link valid till {formattedExpiry}
        </Typography>
      </Box>

      {/* Sidebar */}
      <Box
        sx={{
          width: { xs: "100%", md: "250px" },
          bgcolor: "#FFFFFF",
          p: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Box sx={{ mb: 2, width: "100%" }}>
          <img
            src={"/icons/SML_Saarthi.png"}
            alt="SML Saarthi Logo"
            style={{
              width: "100%",
              maxHeight: "150px",
              objectFit: "contain",
            }}
          />
        </Box>

        <Box
          sx={{
            width: "100%",
            height: 30,
            bgcolor: "#E50019",
            borderRadius: "6px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            px: 1.5,
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
            color: "#fff",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <img
              src={"/icons/Track and Trace.svg"}
              alt="Track and Trace Icon"
              style={{ width: 18, height: 18 }}
            />
            <Typography
              sx={{
                fontFamily: "Manrope",
                fontWeight: 600,
                fontSize: { xs: "11px", md: "13px" },
              }}
            >
              Track and Trace
            </Typography>
          </Box>
          <ArrowForwardIcon sx={{ fontSize: 15, color: "#fff" }} />
        </Box>
      </Box>

      {/* Main Content */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          px: { xs: 2, md: 3 },
          py: 2,
        }}
      >
        {/* Page Title */}
        <Typography
          sx={{
            fontFamily: "Manrope",
            fontWeight: 700,
            fontSize: { xs: "18px", md: "24px" },
            mb: 0.5,
          }}
        >
          Track and Trace / {vehicleNumber}
        </Typography>
        <Typography
          sx={{
            fontFamily: "Manrope",
            fontWeight: 600,
            fontSize: { xs: "14px", md: "18px" },
            mb: 2,
          }}
        >
          Live Tracking
        </Typography>

        {/* Map and Info Section */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", lg: "row" },
            gap: 2,
            mt: 1,
          }}
        >
          {/* Map */}
          <Box
            sx={{
              width: { xs: "100%", lg: "70%" },
              height: { xs: "300px", sm: "400px", md: "600px", lg: "800px" },
              borderRadius: "8px",
              boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
            }}
          >
            <GoogleMapsProvider>
              <VehicleDetailsMap
                godsViewToggle={false}
                vehicles={[vehicleData]}
                trackOption="ALL"
                handleTrackOption={() => {}}
                healthOption={null}
                handleHealthOption={() => {}}
                selectedVehicle={vehicleData}
                handleSelectedVehicle={() => {}}
                mapViewMode="LIVE"
                mapType="VehicleDetails"
              />
            </GoogleMapsProvider>
          </Box>

          {/* Vehicle Info Card on the right */}
        </Box>
      </Box>
    </Box>
  );
}
