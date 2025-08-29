export function addItem(currentCart, productToAdd) {
  const existingItem = currentCart.find((item) => item.id === productToAdd.id);

  if (existingItem) {
    return currentCart.map((item) =>
      item.id === productToAdd.id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );
  } else {
    return [...currentCart, { ...productToAdd, quantity: 1 }];
  }
}

export function removeItem(currentCart, productIdToRemove) {
  const existingItem = currentCart.find(
    (item) => item.id === productIdToRemove
  );

  if (!existingItem) return currentCart;

  if (existingItem.quantity === 1) {
    return currentCart.filter((item) => item.id !== productIdToRemove);
  } else {
    return currentCart.map((item) =>
      item.id === productIdToRemove
        ? { ...item, quantity: item.quantity - 1 }
        : item
    );
  }
}

export function updateItem(currentCart, productId, newQuantity) {
  const quantity = parseInt(newQuantity, 10);

  if (quantity < 1) {
    return currentCart.filter((item) => item.id !== productId);
  }

  return currentCart.map((item) =>
    item.id === productId ? { ...item, quantity: quantity } : item
  );
}

export function calculateTotalQuantity(cartItems) {
  if (!cartItems) return 0;
  return cartItems.reduce((sum, item) => sum + item.quantity, 0);
}

export function calculateTotalPrice(cartItems) {
  if (!cartItems) return 0;
  return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
}
