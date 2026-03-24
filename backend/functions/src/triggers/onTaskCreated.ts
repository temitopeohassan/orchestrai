
import * as functions from "firebase-functions";

export const onTaskCreated = functions.firestore
.document("tasks/{id}")
.onCreate(async (snap)=>{
  const t = snap.data();
  if(!t.dependencies.length){
    await snap.ref.update({status:"open"});
  }
});
