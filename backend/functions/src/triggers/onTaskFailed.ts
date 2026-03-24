
import * as functions from "firebase-functions";
import { shouldRetry } from "../utils/retry";
import { updateTask } from "../services/task.service";

export const onTaskFailed = functions.firestore
.document("tasks/{id}")
.onUpdate(async(change)=>{
  const after = change.after.data();
  if(after.status!=="failed") return;

  if(shouldRetry(after)){
    await updateTask(after.id, {status:"open"});
  }
});
