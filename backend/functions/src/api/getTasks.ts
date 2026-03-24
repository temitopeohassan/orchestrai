
import * as functions from "firebase-functions";
import { db } from "../index";

export const getTasks = functions.https.onRequest(async (req,res)=>{
  const snap = await db.collection("tasks").where("status","==","open").get();
  res.json(snap.docs.map(d=>d.data()));
});
