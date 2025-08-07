interface Product {
  readonly id: string;
  name: string;
  price: number;
};

interface OrderItem {
  product: Product;
  quantity: number;
};

interface Order {
  orderId: string;
  customerName: string;
  items: OrderItem[];
  note?: string;
};

function calculateOrderTotal(order: Order): number {
    return order.items.reduce((total, item) => {
        return total + item.product.price * item.quantity;
    }, 0);
}

function printOrder(order: Order): void {
  console.log(`Đơn hàng: #${order.orderId} - Khách hàng: ${order.customerName} - Sản phẩm:`);

  order.items.forEach(item => {
    let name = item.product.name;
    let quantity = item.quantity;
    let totalPrice = item.product.price * quantity;
    console.log(`- ${name} × ${quantity} → ${totalPrice.toLocaleString('vi-VN')} VND`);
  });

  let total = calculateOrderTotal(order);
  console.log(`Tổng cộng: ${total.toLocaleString('vi-VN')} VND`);

  if (order.note) {
    console.log(`Ghi chú: ${order.note}`);
  }
}

let shirt: Product = { id: "P001", name: "Áo sơ mi", price: 250000 };
let pants: Product = { id: "P002", name: "Quần tây", price: 400000 };

let order: Order = {
  orderId: "ORD001",
  customerName: "Nguyễn Văn A",
  items: [
    { product: shirt, quantity: 2 },
    { product: pants, quantity: 1 }
  ],
  note: "Giao sau 18h"
};

printOrder(order);