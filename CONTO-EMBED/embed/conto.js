/* CONTO EMBED SDK v0.2.0
 * Browser APIs are provided by the visitor's browser and remain permission-controlled.
 */
(function (root) {
  "use strict";

  const CONTO = {
    version: "0.2.0",
    capabilities: ["camera", "microphone", "location", "notifications", "screen", "permissions", "api"],
    isSecureContext: !!root.isSecureContext,

    async requestCamera(constraints) {
      if (!root.isSecureContext) throw new Error("Camera requires HTTPS or localhost.");
      if (!navigator.mediaDevices?.getUserMedia) throw new Error("Camera is unavailable in this browser or context.");
      return navigator.mediaDevices.getUserMedia({ audio: false, video: constraints || true });
    },

    async requestMicrophone(constraints) {
      if (!root.isSecureContext) throw new Error("Microphone requires HTTPS or localhost.");
      if (!navigator.mediaDevices?.getUserMedia) throw new Error("Microphone is unavailable in this browser or context.");
      return navigator.mediaDevices.getUserMedia({ audio: constraints || true, video: false });
    },

    async getLocation(options) {
      if (!root.isSecureContext) throw new Error("Geolocation requires HTTPS or localhost.");
      if (!navigator.geolocation) throw new Error("Geolocation is unavailable.");
      return new Promise((resolve, reject) => navigator.geolocation.getCurrentPosition(
        resolve, reject, options || { enableHighAccuracy: false, timeout: 15000, maximumAge: 30000 }
      ));
    },

    async requestNotifications() {
      if (!("Notification" in root)) throw new Error("Notifications are unavailable.");
      if (Notification.permission === "default") return Notification.requestPermission();
      return Notification.permission;
    },

    async shareScreen(options) {
      if (!root.isSecureContext) throw new Error("Screen sharing requires HTTPS or localhost.");
      if (!navigator.mediaDevices?.getDisplayMedia) throw new Error("Screen sharing is unavailable.");
      return navigator.mediaDevices.getDisplayMedia(options || { video: true, audio: false });
    },

    async permissionStatus(name) {
      if (!navigator.permissions?.query) return { state: "unsupported" };
      try { return await navigator.permissions.query({ name }); }
      catch (_) { return { state: "unsupported" }; }
    },

    apiRequest(url, options) {
      return fetch(url, options || {});
    },

    stopStream(stream) {
      if (stream?.getTracks) stream.getTracks().forEach(track => track.stop());
    }
  };

  if (!root.CONTO) {
    Object.defineProperty(root, "CONTO", {
      value: Object.freeze(CONTO),
      configurable: false,
      writable: false
    });
  }
})(window);
