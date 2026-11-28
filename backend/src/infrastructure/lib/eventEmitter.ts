import EventEmitter from "node:events";

export const eventEmitter = new EventEmitter();

/* 

We use EventEmitter here because we don't have microservices and the achievement can be just ignored for the next time when the server 
crashes , because eventEmitter loses the event on a crash unlike brokers


*/