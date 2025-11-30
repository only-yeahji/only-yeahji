// v8 호환 Service Worker
importScripts('https://www.gstatic.com/firebasejs/8.10.1/firebase-app.js');
importScripts('https://www.gstatic.com/firebasejs/8.10.1/firebase-messaging.js');

firebase.initializeApp({
  apiKey: "AIzaSyA7j1sYk2CvKNBkey9BdPHedMMYEHmxWWU",
  authDomain: "only-yeahji.firebaseapp.com",
  projectId: "only-yeahji",
  storageBucket: "only-yeahji.firebasestorage.app",
  messagingSenderId: "828903537796",
  appId: "1:828903537796:web:44464a9dfcf1e66993d6d1",
  measurementId: "G-QGL0T76874"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(payload => {
  const title = payload.notification.title;
  const options = {
    body: payload.notification.body,
    icon: '/favicon.ico'
  };
  self.registration.showNotification(title, options);
});
