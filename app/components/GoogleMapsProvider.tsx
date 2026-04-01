"use client";

import { Status, Wrapper } from "@googlemaps/react-wrapper";
import config from "@/config/index";
import React from "react";
import { Box, CircularProgress, Grid } from "@mui/material";
import ClearIcon from "@mui/icons-material/Clear";

const render = (status: Status) => {
  return (
    <Grid container className="flex-center-xy" height="100%">
      <Grid item>
        <Box textAlign="center">
          {status === Status.LOADING && (
            <CircularProgress sx={{ fontSize: "4rem" }} />
          )}
          {status === Status.FAILURE && <ClearIcon sx={{ fontSize: "4rem" }} />}
        </Box>

        <Box textAlign="center" mt={1}>
          {status === Status.LOADING && "Loading Map..."}
          {status === Status.FAILURE && "Failed to load map"}
        </Box>
      </Grid>
    </Grid>
  );
};

interface GoogleMapsProviderProps {
  children: React.ReactNode;
}

const GoogleMapsProvider = ({ children }: GoogleMapsProviderProps) => {
  return (
    <Wrapper
      apiKey={config.GOOGLE_MAPS_API_KEY}
      libraries={["drawing", "geometry", "marker", "places", "visualization"]}
      render={render}
    >
      {children}
    </Wrapper>
  );
};

export default GoogleMapsProvider;
