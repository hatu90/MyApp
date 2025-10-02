/*
 * Licensed to the Apache Software Foundation (ASF) under one
 * or more contributor license agreements.  See the NOTICE file
 * distributed with this work for additional information
 * regarding copyright ownership.  The ASF licenses this file
 * to you under the Apache License, Version 2.0 (the
 * "License"); you may not use this file except in compliance
 * with the License.  You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

// Wait for the deviceready event before using any of Cordova's device APIs.
// See https://cordova.apache.org/docs/en/latest/cordova/events/events.html#deviceready
document.addEventListener("deviceready", function() {
    console.log("Device is ready");

    // Now FirebasePlugin is available
    if (typeof FirebasePlugin !== "undefined") {
        FirebasePlugin.getToken(function(token) {
            console.log("FCM Token: " + token);
            alert("FCM Token: " + token);
            // Save to sessionStorage for webview fallback
            try {
                sessionStorage.setItem("fcmToken", token);
            } catch (e) {}
            // Send token to webview
            window.postMessage({ type: "FCM_TOKEN", token }, "*");
        }, function(error) {
            console.error(error);
        });

        FirebasePlugin.onMessageReceived(function(message) {
            alert("Notification received: " + JSON.stringify(message));
            console.log("Notification received: " + JSON.stringify(message));
        }, function(error) {
            alert("Message error: " + error);
            console.error("Message error: " + error);
        });
    } else {
        console.error("FirebasePlugin not available");
    }
}, false);