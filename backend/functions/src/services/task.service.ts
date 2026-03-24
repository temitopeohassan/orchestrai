
import { db } from "../index";
import { v4 as uuid } from "uuid";

export const createTask = async (workflowId:string, action:string, dependencies:any[]=[])=>{
  const id = uuid();
  await db.collection("tasks").doc(id).set({
    id, workflowId, action, dependencies,
    status:"pending", retryCount:0, maxRetries:3
  });
  return id;
};

export const updateTask = async (id:string, data:any)=>{
  await db.collection("tasks").doc(id).update(data);
};
