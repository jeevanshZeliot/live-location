interface CustomPopupProps {
  position: google.maps.LatLngLiteral;
  zIndex?: number;
  map: google.maps.Map | null;
  setPopupContainerDivState: (containerDiv: HTMLDivElement) => void;
}

const getCustomPopup = (google: typeof window.google) => {
  return class CustomPopup extends google.maps.OverlayView {
    visible: boolean;
    position: google.maps.LatLngLiteral;
    containerDiv: HTMLDivElement;
    constructor({
      position,
      zIndex = 0,
      map = null,
      setPopupContainerDivState,
    }: CustomPopupProps) {
      super();
      this.visible = true;
      this.position = position;
      this.containerDiv = document.createElement("div");
      this.containerDiv.style.position = "absolute";
      this.containerDiv.style.transform = "translate(-50%,-113%)";
      this.containerDiv.style.maxWidth = "600px";
      this.containerDiv.style.zIndex = `${zIndex}`;
      this.containerDiv.tabIndex = -1;
      setPopupContainerDivState(this.containerDiv);
      this.setMap(map);
    }

    onAdd() {
      this.getPanes()?.floatPane.appendChild(this.containerDiv);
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
      this.containerDiv.style.left = divPosition?.x + "px";
      this.containerDiv.style.top = divPosition?.y + "px";
    }

    getPosition() {
      return new google.maps.LatLng(this.position);
    }

    getVisible() {
      return this.visible;
    }
  };
};
export default getCustomPopup;
