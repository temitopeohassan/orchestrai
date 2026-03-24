
import * as admin from "firebase-admin";
import * as functions from "firebase-functions";

admin.initializeApp();
export const db = admin.firestore();

// APIs
export { intent } from "./api/intent";
export { registerAgent } from "./api/registerAgent";
export { submitBid } from "./api/submitBid";
export { submitResult } from "./api/submitResult";
export { getTasks } from "./api/getTasks";

// Triggers
export { onTaskCreated } from "./triggers/onTaskCreated";
export { onBidSubmitted } from "./triggers/onBidSubmitted";
export { onTaskCompleted } from "./triggers/onTaskCompleted";
export { onTaskFailed } from "./triggers/onTaskFailed";
