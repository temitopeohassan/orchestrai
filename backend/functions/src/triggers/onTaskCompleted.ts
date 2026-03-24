
import * as functions from "firebase-functions";

export const onTaskCompleted = functions.firestore
.document("tasks/{id}")
.onUpdate(async(change)=>{
  const after = change.after.data();
  if(after.status!=="completed") return;
});
