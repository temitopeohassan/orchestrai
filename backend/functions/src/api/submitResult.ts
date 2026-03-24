
import * as functions from "firebase-functions";
import { updateTask } from "../services/task.service";

export const submitResult = functions.https.onRequest(async (req,res)=>{
  const {taskId, result} = req.body;
  await updateTask(taskId, {status:"completed", result});
  res.json({ok:true});
});
