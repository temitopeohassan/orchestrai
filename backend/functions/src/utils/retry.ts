
export const shouldRetry = (task:any) => task.retryCount < task.maxRetries;
