
import { callAgent } from "../services/agent.service";
import { updateTask } from "../services/task.service";

export const execute = async (task:any, agent:any)=>{
  try{
    await updateTask(task.id, {status:"in_progress"});
    const result = await callAgent(agent.endpoint, {action:task.action});
    await updateTask(task.id, {status:"completed", result});
  }catch(e){
    await updateTask(task.id, {
      status:"failed",
      retryCount: task.retryCount+1
    });
  }
};
