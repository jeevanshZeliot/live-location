import { Theme } from "@mui/material";
export function getTrackingStatusDisplayParams(theme: Theme, status: string) {
  switch (status) {
    case "RUNNING":
      return {
        text: "Running",
        textColor: theme.palette.white.main,
        backgroundColor: theme.palette.success.main,
      };
    case "IDLE":
      return {
        text: "Idle",
        textColor: theme.palette.white.main,
        backgroundColor: theme.palette.warning.main,
      };
    case "HALT":
      return {
        text: "Halt",
        textColor: theme.palette.white.main,
        backgroundColor: theme.palette.error.main,
      };
    case "NO_GPS":
      return {
        text: "No GPS",
        textColor: theme.palette.white.main,
        backgroundColor: theme.palette.grey3.main,
      };
    case "OFFLINE":
      return {
        text: "Offline",
        textColor: theme.palette.white.main,
        backgroundColor: theme.palette.grey3.main,
      };
    case "DISCONNECTED":
      return {
        text: "Disconnected",
        textColor: theme.palette.white.main,
        backgroundColor: theme.palette.black.main,
      };
    case "NO_DATA":
      return {
        text: "No Data",
        textColor: theme.palette.white.main,
        backgroundColor: theme.palette.black.main,
      };
    default:
      return {
        text: "No Data",
        textColor: theme.palette.white.main,
        backgroundColor: theme.palette.black.main,
      };
  }
}