// Give the service worker access to Firebase Messaging.
// Note that you can only use Firebase Messaging here. Other Firebase libraries
// are not available in the service worker.
// const  {  successToast } = toastMsg();
importScripts("https://www.gstatic.com/firebasejs/8.10.1/firebase-app.js");
importScripts(
    "https://www.gstatic.com/firebasejs/8.10.1/firebase-messaging.js"
);


// Initialize the Firebase app in the service worker by passing in
// your app's Firebase config object.
// https://firebase.google.com/docs/web/setup#config-object
firebase.initializeApp({
    apiKey: "AIzaSyCPl8lK0EeLpG-JqoKGpk8tGFy64F486Aw",
    authDomain: "asir-71111.firebaseapp.com",
    projectId: "asir-71111",
    storageBucket: "asir-71111.firebasestorage.app",
    messagingSenderId: "893302493919",
    appId: "1:893302493919:web:44ecab9c0fce972abd8f6a",
    measurementId: "G-3EXD0R472T"
});
// Retrieve an instance of Firebase Messaging so that it can handle background
// messages.
const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {

    console.log(
        "[firebase-messaging-sw.js] Received background message ",
        payload
    );
    // successToast(payload);
    // Customize notification here
    const notificationTitle = payload.notification.title;
    const notificationOptions = {
        body: payload.notification.body,
        icon: 'logo.svg',
    };

    self.registration.showNotification(notificationTitle, notificationOptions);
});



