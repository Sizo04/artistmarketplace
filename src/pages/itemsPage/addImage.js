import { setCapturedImage } from "./capturedImg.js";

const liveStreamVideo = document.querySelector("video#liveStream");
const screenShotCanvas = document.querySelector("canvas");
const captureImageButton = document.querySelector("button#captureImage");
const imageButton = document.querySelector("#photoButton");
let itemsContainer = document.querySelector("#itemsContainer");

export function initCaptureImagePage() {
  console.log("initCaptureImagePage");

  navigator.mediaDevices
    .getUserMedia({
      video: {
        facingMode: { ideal: "environment" },
      },
    })
    .then((stream) => {
      liveStreamVideo.srcObject = stream;
    });

  captureImageButton.addEventListener("click", function () {
    screenShotCanvas.width = liveStreamVideo.clientWidth;
    screenShotCanvas.height = liveStreamVideo.clientHeight;

    const ctx = screenShotCanvas.getContext("2d");
    ctx.drawImage(
      liveStreamVideo,
      0,
      0,
      screenShotCanvas.width,
      screenShotCanvas.height
    );

    const img = screenShotCanvas.toDataURL("image/png");
    window.location.hash = "#itemsPage";
    itemsContainer = "";
    imageButton.style.backgroundImage = `url(${img})`;
    setCapturedImage(img);
  });
}
