export const ORDER_EVENTS = {
  CREATED: 'order.created',
  STATUS_CHANGED: 'order.status.changed',
  ITEM_ADDED: 'order.item.added',
  CANCELLED: 'order.cancelled',
} as const;

export type OrderEventType = (typeof ORDER_EVENTS)[keyof typeof ORDER_EVENTS];
