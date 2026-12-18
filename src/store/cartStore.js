export const cartStore = {
  items: [],
  addItem(product) {
    const existingItem = this.items.find((item) => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      this.items.push({
        ...product,
        quantity: 1,
      });
    }

    this.notify("addItem");
  },
  removeItem(productId) {
    this.items = this.items.filter((item) => item.id !== productId);
    this.notify("removeItem");
  },
  increaseQuantity(productId) {
    const item = this.items.find((item) => item.id === productId);
    if (item) {
      item.quantity += 1;
      this.notify("increaseQuantity");
    }
  },
  decreaseQuantity(productId) {
    const item = this.items.find((item) => item.id === productId);
    if (item && item.quantity > 1) {
      item.quantity -= 1;
      this.notify("decreaseQuantity");
    } else if (item && item.quantity === 1) {
      this.removeItem(productId);
    }
  },
  getTotalCount() {
    return this.items.reduce((total, item) => total + item.quantity, 0);
  },
  getTotalPrice() {
    return this.items.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  },
  clear() {
    this.items = [];
    this.notify("clear");
  },
  subscribers: [],

  subscribe(callback) {
    this.subscribers.push(callback);
  },
  notify(action) {
    this.subscribers.forEach((callback) => callback(action, this.items));
  },
};












