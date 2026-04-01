import {
  Box,
  Card,
  CardContent,
  Grid,
  IconButton,
  LinearProgress,
  Paper,
  SvgIcon,
  Tooltip,
  Typography,
  alpha,
  useTheme,
  Button,
} from "@mui/material";
import { GridCloseIcon } from "@mui/x-data-grid";
import moment from "moment";

// MUI Icons
import ShareIcon from "@mui/icons-material/ShareOutlined";
import CenterFocusWeakIcon from "@mui/icons-material/CenterFocusWeak";
import ModeOfTravelIcon from "@mui/icons-material/ModeOfTravel";

// Local assets
import { getTrackingStatusDisplayParams } from "../../utils/utils";
import React from "react";
import liveTrack from "@/assets/icons/Live Track.svg";
interface LiveTrackingCardProps {
  // vehicleId: string;
  vehicle: any;
  handleSelectedVehicle: (vehicle: any | null) => void;
  isVehicleDetailCard?: boolean;
  onShareClick: (vehicle: any) => void;
}

const LiveTrackingCard = (props: LiveTrackingCardProps) => {
  const [isShareOpen, setShareOpen] = React.useState(false);
  const [isDialogOpen, setDialogOpen] = React.useState(false);
  const [showLocationForm, setShowLocationForm] = React.useState(false);

  const { isVehicleDetailCard, onShareClick, vehicle } = props;

  const theme = useTheme();

  let fuelColor;
  const fuelLevelPercentage = props.vehicle.fuelLevel || 0;
  if (fuelLevelPercentage <= 20) fuelColor = theme.palette.error.main;
  else if (fuelLevelPercentage > 20 && fuelLevelPercentage <= 70)
    fuelColor = theme.palette.warning.main;
  else if (fuelLevelPercentage > 70 && fuelLevelPercentage <= 100)
    fuelColor = theme.palette.success.main;

  const handleGridClose = () => {
    if (typeof props.handleSelectedVehicle === "function") {
      props.handleSelectedVehicle(null);
    }
    setShareOpen(false);
  };

  const {
    text: statusText,
    textColor: statusTextColor,
    backgroundColor: statusBackgroundColor,
  } = getTrackingStatusDisplayParams(theme, props.vehicle.trackingStatus);

  const handleOpenDialog = () => {
    setDialogOpen(true);
    setShowLocationForm(true);
    onShareClick(vehicle);
  };
  const handleCloseDialog = () => {
    setDialogOpen(false);
    setShowLocationForm(false);
  };
  return (
    <Card
      sx={{
        // width: "450px",
        cursor: "pointer",
        position: "relative",
        top: "-30px",
        right: "10px",
        backgroundColor: "white",
        transform: "scale(0.85)",
      }}
    >
      <Grid
        container
        wrap="nowrap"
        sx={{ height: "100%", position: "relative" }}
      >
        {/* <Grid
          item
          sx={{
            width: "30px",
            padding: "5px",
            height: "100%",
            position: "absolute",
          }}
        >
          <Box
            sx={{
              borderRight: `2px solid ${healthStatusTextColor}`,
              height: "100%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Box
              sx={{
                transform: "rotate(-90deg)",
                color: healthStatusTextColor,
                whiteSpace: "nowrap",
                textAlign: "center",
                fontSize: "1rem",
                fontWeight: "700",
              }}
            >
              {healthStatusText}
            </Box>
          </Box>
        </Grid> */}
        <Grid item flexGrow={1} py={1} pr={1} pl={2}>
          <Grid
            container
            style={{ width: "100%", justifyContent: "space-between" }}
          >
            <Grid item>
              <Grid
                container
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Grid item>
                  <Typography
                    component="div"
                    sx={{
                      fontWeight: "bold",
                      fontSize: " 1.5rem",
                      color: "#031C36",
                      textTransform: "uppercase",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      maxWidth: "13vw",
                    }}
                  >
                    {props.vehicle?.vehicleRegistrationNumber ||
                      props.vehicle?.uniqueId.split("_")[1] ||
                      "N/A"}
                  </Typography>
                </Grid>
              </Grid>

              <Grid
                container
                alignItems="center"
                justifyContent={"space-between"}
              >
                <Grid item>
                  <Typography
                    sx={{
                      color: theme.palette.grey3.main,
                      marginRight: "12px",
                      textTransform: "uppercase",
                      fontWeight: "500",
                    }}
                  >
                    {props.vehicle.chassisNumber}
                  </Typography>
                </Grid>
              </Grid>
            </Grid>

            <Grid
              item
              style={{
                alignSelf: "flex-start",
                justifyContent: "space-between",
                paddingLeft: "1rem",
              }}
            >
              {/* Status Indicator */}
              <Grid
                container
                wrap="nowrap"
                alignItems="center"
                justifyContent="space-between"
                sx={{ width: "100%" }}
              >
                {/* Status Indicator */}
                <Grid
                  item
                  sx={{
                    backgroundColor: statusBackgroundColor,
                    textAlign: "center",
                    borderRadius: "4px",
                    width: "10rem",
                    height: "2.5rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Box
                    sx={{
                      color: statusTextColor,
                      fontSize: ".9rem",
                      fontWeight: "bold",
                      width: "100%",
                      textAlign: "center",
                    }}
                  >
                    {[
                      "HALT",
                      "OFFLINE",
                      "DEAD",
                      "NODATA",
                      "DISCONNECTED",
                    ].includes(props.vehicle.trackingStatus.toUpperCase())
                      ? props.vehicle.trackingStatus.charAt(0).toUpperCase() +
                        props.vehicle.trackingStatus.slice(1).toLowerCase()
                      : `${props.vehicle.trackingStatus.charAt(0).toUpperCase()}${props.vehicle.trackingStatus
                          .slice(1)
                          .toLowerCase()} ${props.vehicle.speed} km/h`}
                  </Box>
                </Grid>

                {/* Close Icon */}
                {!isVehicleDetailCard && (
                  <Grid item>
                    <IconButton
                      aria-label="close"
                      size="small"
                      onClick={handleGridClose}
                    >
                      <GridCloseIcon />
                    </IconButton>
                  </Grid>
                )}
              </Grid>
            </Grid>
          </Grid>
          <Grid
            container
            direction="row"
            justifyContent="flex-start"
            alignItems="flex-start"
            mt={2}
          >
            <Grid
              item
              direction="column"
              justifyContent="flex-start"
              alignItems="flex-start"
              mr={5}
            >
              <Typography
                variant="body2"
                sx={{
                  color: theme.palette.grey4.main,
                  fontSize: "0.9rem",
                  fontWeight: 800,
                  marginBottom: "0.5rem",
                }}
              >
                AC:
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: theme.palette.ctaBlue.main,
                  fontSize: "0.9rem",
                  fontWeight: 800,
                }}
              >
                {props?.vehicle?.airConditioner &&
                props?.vehicle?.trackingStatus != "HALT"
                  ? props.vehicle.airConditioner
                  : "N/A"}
              </Typography>
            </Grid>

            <Grid
              item
              direction="column"
              justifyContent="flex-start"
              alignItems="flex-start"
              mr={5}
            >
              <Typography
                variant="body2"
                sx={{
                  color: theme.palette.grey4.main,
                  fontSize: "0.9rem",
                  fontWeight: 800,
                  marginBottom: "0.5rem",
                }}
              >
                Gear:
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: theme.palette.ctaBlue.main,
                  fontSize: "0.9rem",
                  fontWeight: 800,
                }}
              >
                {props?.vehicle?.currentGear &&
                props?.vehicle?.trackingStatus != "HALT"
                  ? props.vehicle.currentGear
                  : "N/A"}
              </Typography>
            </Grid>
            <Grid
              item
              direction="column"
              justifyContent="flex-start"
              alignItems="flex-start"
              mr={5}
            >
              <Typography
                variant="body2"
                sx={{
                  color: theme.palette.grey4.main,
                  fontSize: "0.9rem",
                  fontWeight: 800,
                  marginBottom: "0.5rem",
                }}
              >
                Odometer:
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: theme.palette.ctaBlue.main,
                  fontSize: "0.9rem",
                  fontWeight: 800,
                }}
              >
                {props?.vehicle?.odometer ? props.vehicle.odometer : "N/A"}
              </Typography>
            </Grid>
            <Grid
              item
              direction="column"
              justifyContent="flex-start"
              alignItems="flex-start"
            >
              <Typography
                variant="body2"
                sx={{
                  color: theme.palette.grey4.main,
                  fontSize: "0.9rem",
                  fontWeight: 800,
                  marginBottom: "0.5rem",
                }}
              >
                Drive Mode:
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: theme.palette.ctaBlue.main,
                  fontSize: "0.9rem",
                  fontWeight: 800,
                }}
              >
                {props?.vehicle?.driveMode
                  ? props.vehicle.driveMode.replace("_", " ")
                  : "N/A"}
              </Typography>
            </Grid>
          </Grid>
          <Grid container direction={"column"} width={"100%"}>
            <Grid item>
              <Grid container>
                <Grid item width={"100%"}>
                  <Grid>
                    <Typography
                      style={{
                        padding: "1rem 0 0.5rem 0",
                        fontSize: "0.9rem",
                        fontWeight: "600",
                      }}
                    >
                      Location: <br></br>
                      <span style={{ color: "#004E9E" }}>
                        {props.vehicle.address}
                      </span>
                    </Typography>
                    <Typography
                      style={{
                        color: theme.palette.grey3.main,
                        fontSize: "0.8rem",
                        fontWeight: "500",
                        paddingBottom: "0.5rem",
                      }}
                    >
                      Last Updated:{" "}
                      {moment
                        .unix(parseInt(props.vehicle.lastOnline))
                        .format("hh:mm:ss A, DD MMM 'YY")}
                    </Typography>
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
          {!isVehicleDetailCard && (
            <Grid
              style={{
                display: "flex",
                justifyContent: "space-between",
                width: "100%",
                paddingRight: "2rem",
                alignItems: "center",
              }}
            >
              {/* Nearby */}

              {/* Trip Replay */}

              {/* Share */}

              <div>
                {/* <VolvoButtonContained
                  // variant="contained"
                  sx={{
                    backgroundColor: "#031C36",
                    height: "2.8rem",
                    width: "7.3rem",
                  }}
                  onClick={() =>
                    navigate(
                      `/tracking/vehicle-details/${props.vehicle.uniqueId}`,
                    )
                  }
                >
                  Details
                </VolvoButtonContained> */}
              </div>
            </Grid>
          )}
        </Grid>
      </Grid>
    </Card>
  );
};

export default LiveTrackingCard;
