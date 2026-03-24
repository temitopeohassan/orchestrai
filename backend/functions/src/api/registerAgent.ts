
import * as functions from "firebase-functions";
import { db } from "../index";

export const registerAgent = functions.https.onRequest(async (req,res)=>{
  const ref = db.collection("agents").doc();
  await ref.set({...req.body, reputation:100});
  res.json({agentId:ref.id});
});
