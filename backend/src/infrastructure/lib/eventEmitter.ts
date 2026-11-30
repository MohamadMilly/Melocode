import EventEmitter from "node:events";
import type { AppEvents } from "../../shared/types/appEvents.js";

// In-memory events are lost if the process crashes.
type EventListener<EventName extends keyof AppEvents> = (
  payload: AppEvents[EventName],
) => void;

class TypedEventEmitter {
  private readonly emitter = new EventEmitter();

  emit<EventName extends keyof AppEvents>(
    eventName: EventName,
    payload: AppEvents[EventName],
  ): boolean {
    return this.emitter.emit(eventName, payload);
  }

  on<EventName extends keyof AppEvents>(
    eventName: EventName,
    listener: EventListener<EventName>,
  ): this {
    this.emitter.on(eventName, listener);
    return this;
  }
}

export const eventEmitter = new TypedEventEmitter();