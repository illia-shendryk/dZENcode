let broadcastFunction = null;

// Инициализация broadcast функции
export function initBroadcast(broadcastFn) {
  broadcastFunction = broadcastFn;
  console.log('✅ Broadcast function initialized');
}

// Broadcast обновлений продуктов
export function broadcastProductsUpdate(products) {
  if (broadcastFunction) {
    broadcastFunction({
      type: 'products:update',
      payload: { products }
    });
  }
}

// Broadcast создания продукта
export function broadcastProductCreated(product) {
  if (broadcastFunction) {
    broadcastFunction({
      type: 'product:created',
      payload: { product }
    });
  }
}

// Broadcast обновления продукта
export function broadcastProductUpdated(product) {
  if (broadcastFunction) {
    broadcastFunction({
      type: 'product:updated',
      payload: { product }
    });
  }
}

// Broadcast удаления продукта
export function broadcastProductDeleted(id) {
  if (broadcastFunction) {
    broadcastFunction({
      type: 'product:deleted',
      payload: { id }
    });
  }
}

// Broadcast обновлений приходов
export function broadcastArrivalsUpdate(arrivals) {
  if (broadcastFunction) {
    broadcastFunction({
      type: 'arrivals:update',
      payload: { arrivals }
    });
  }
}

// Broadcast создания прихода
export function broadcastArrivalCreated(arrival) {
  if (broadcastFunction) {
    broadcastFunction({
      type: 'arrival:created',
      payload: { arrival }
    });
  }
}

// Broadcast обновления прихода
export function broadcastArrivalUpdated(arrival) {
  if (broadcastFunction) {
    broadcastFunction({
      type: 'arrival:updated',
      payload: { arrival }
    });
  }
}

// Broadcast удаления прихода
export function broadcastArrivalDeleted(id) {
  if (broadcastFunction) {
    broadcastFunction({
      type: 'arrival:deleted',
      payload: { id }
    });
  }
}
