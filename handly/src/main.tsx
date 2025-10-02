import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

function main() {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );

  if (window.FirebasePlugin) {
    window.FirebasePlugin.hasPermission(function (hasPermission) {
      if (!hasPermission) {
        window.FirebasePlugin.grantPermission();
      }
    });

    // Get FCM token
    window.FirebasePlugin.getToken(function (token) {
      console.log("FCM Token: " + token);
      // Send this token to your server
    }, function (error) {
      console.error(error);
    });

    // Refresh token callback
    window.FirebasePlugin.onTokenRefresh(function (token) {
      console.log("Token refreshed: " + token);
    }, function (error) {
      console.error(error);
    });

    // Handle foreground notifications
    window.FirebasePlugin.onMessageReceived(function (message) {
      if (message.tap) {
        console.log("Notification tapped in background");
      } else {
        console.log("Foreground notification: ", message);
      }
    }, function (error) {
      console.log('errror')
      console.error(error);
    });
  }
}

main();

// document.addEventListener('deviceready', onDeviceReady, false);

// function onDeviceReady() {
//   main();
// }
