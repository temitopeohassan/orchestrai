
import * as functions from "firebase-functions";
import { db } from "../index";

export const submitBid = functions.https.onRequest(async (req,res)=>{
  const {taskId, agentId, price, latency} = req.body;

  await db.collection(`tasks/${taskId}/bids`).add({
    agentId, price, latency
  });

  res.json({ok:true});
});
