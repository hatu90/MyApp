

import { onDocumentCreated } from "firebase-functions/v2/firestore";
import * as admin from "firebase-admin";


admin.initializeApp();

// Helper to get FCM token by userId (assumes a collection 'accounts' with 'fcmToken' field)
async function getFcmTokenByUserId(userId: string): Promise<string | null> {
	if (!userId) return null;
	const userSnap = await admin.firestore().collection("accounts").doc(userId).get();
	return userSnap.exists ? (userSnap.data() as any).fcmToken : null;
}

// Helper to get retailer's userId by retailerId
async function getRetailerUserId(retailerId: string): Promise<string | null> {
	if (!retailerId) return null;
	const retailerSnap = await admin.firestore().collection("retailers").doc(retailerId).get();
	return retailerSnap.exists ? (retailerSnap.data() as any).accountId : null;
}


export const onBookingCreate = onDocumentCreated("bookings/{bookingId}", async (event) => {
  console.log("onBookingCreate triggered for bookingId:", event);
	const snap = event.data;
	if (!snap) return;
	const booking = snap.data();
	if (!booking) return;

	// Find retailer's userId
	const retailerUserId = await getRetailerUserId(booking.retailerId);
	const tokens: string[] = [];

	// Get FCM token for retailer
	if (retailerUserId) {
		const retailerToken = await getFcmTokenByUserId(retailerUserId);
		if (retailerToken) tokens.push(retailerToken);
	}

	// Get FCM token for user (if present)
	if (booking.userId) {
		const userToken = await getFcmTokenByUserId(booking.userId);
		if (userToken) tokens.push(userToken);
	}

	if (tokens.length === 0) return;

	const payload = {
		notification: {
			title: "New Booking Created",
			body: `Booking for service: ${booking.serviceId} on ${booking.date}`,
		},
		data: {
			bookingId: event.params.bookingId,
			serviceId: booking.serviceId,
		},
	};

	try {
		const multicastMessage = {
			tokens,
			notification: payload.notification,
			data: payload.data,
		};
		await admin.messaging().sendEachForMulticast(multicastMessage);
		console.log("FCM sent to:", tokens);
	} catch (err) {
		console.error("Error sending FCM:", err);
	}
});
