// firebase-messaging-sw.js 내용
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

// 여기에 당신의 firebaseConfig 객체 그대로 붙여넣기
const firebaseConfig = {
  apiKey: "AIzaSyA7j1sYk2CvKNBkey9BdPHedMMYEHmxWWU",
  authDomain: "only-yeahji.firebaseapp.com",
  projectId: "only-yeahji",
  storageBucket: "only-yeahji.firebasestorage.app",
  messagingSenderId: "828903537796",
  appId: "1:828903537796:web:44464a9dfcf1e66993d6d1",
  measurementId: "G-QGL0T76874"
};

firebase.initializeApp(firebaseConfig);
const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log('백그라운드 메시지:', payload);
  
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: '/favicon.ico'  // 아임웹 파비콘 경로
  };
  
  self.registration.showNotification(notificationTitle, notificationOptions);
});
