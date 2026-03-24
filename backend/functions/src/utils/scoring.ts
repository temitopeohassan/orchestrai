
export const score = (price:number, latency:number, reputation:number) =>
  price*0.4 + latency*0.2 - reputation*0.4;
