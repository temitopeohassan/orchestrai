
import * as functions from "firebase-functions";
import { createTask } from "../services/task.service";
import { db } from "../index";

export const intent = functions.https.onRequest(async (req,res)=>{
  const workflowRef = db.collection("workflows").doc();
  await workflowRef.set({status:"running"});

  await createTask(workflowRef.id, "search_flights", []);
  await createTask(workflowRef.id, "book_hotel", []);

  res.json({workflowId: workflowRef.id});
});
