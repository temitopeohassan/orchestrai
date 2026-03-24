
import * as functions from "firebase-functions";
import { db } from "../index";

export const onBidSubmitted = functions.firestore
.document("tasks/{taskId}/bids/{bidId}")
.onCreate(async (_,ctx)=>{
  const {taskId} = ctx.params;
  const bids = await db.collection(`tasks/${taskId}/bids`).get();

  let best:any=null;
  bids.forEach(d=>{
    const b = d.data();
    const score = b.price - b.latency;
    if(!best || score<best.score){
      best={...b, score};
    }
  });

  if(best){
    await db.collection("tasks").doc(taskId).update({
      assignedAgent:best.agentId,
      status:"assigned"
    });
  }
});
