/* CONTO EMBED SDK v0.1.0 — browser APIs remain controlled by the visitor's browser. */
(function(root){
 'use strict';
 const CONTO={
  version:'0.1.0',capabilities:['camera','microphone','location','notifications','screen','permissions','api'],isSecureContext:!!root.isSecureContext,
  async requestCamera(constraints){if(!root.isSecureContext)throw Error('Camera requires HTTPS or localhost.');if(!navigator.mediaDevices?.getUserMedia)throw Error('Camera unavailable in this browser or context.');return navigator.mediaDevices.getUserMedia({audio:false,video:constraints||true})},
  async requestMicrophone(constraints){if(!root.isSecureContext)throw Error('Microphone requires HTTPS or localhost.');if(!navigator.mediaDevices?.getUserMedia)throw Error('Microphone unavailable in this browser or context.');return navigator.mediaDevices.getUserMedia({audio:constraints||true,video:false})},
  async getLocation(options){if(!root.isSecureContext)throw Error('Geolocation requires HTTPS or localhost.');if(!navigator.geolocation)throw Error('Geolocation unavailable.');return new Promise((resolve,reject)=>navigator.geolocation.getCurrentPosition(resolve,reject,options||{enableHighAccuracy:false,timeout:15000,maximumAge:30000}))},
  async requestNotifications(){if(!('Notification'in root))throw Error('Notifications unavailable.');if(Notification.permission==='default')return Notification.requestPermission();return Notification.permission},
  async shareScreen(options){if(!root.isSecureContext)throw Error('Screen sharing requires HTTPS or localhost.');if(!navigator.mediaDevices?.getDisplayMedia)throw Error('Screen sharing unavailable.');return navigator.mediaDevices.getDisplayMedia(options||{video:true,audio:false})},
  async permissionStatus(name){if(!navigator.permissions?.query)return{state:'unsupported'};try{return await navigator.permissions.query({name})}catch(_){return{state:'unsupported'}}},
  async apiRequest(url,options){return fetch(url,options||{})},
  stopStream(stream){if(stream?.getTracks)stream.getTracks().forEach(track=>track.stop())}
 };
 Object.defineProperty(root,'CONTO',{value:Object.freeze(CONTO),configurable:false,writable:false});
})(window);