"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
;
;
;
function calculateOrderTotal(order) {
    return order.items.reduce((total, item) => {
        return total + item.product.price * item.quantity;
    }, 0);
}
function printOrder(order) {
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
let shirt = { id: "P001", name: "Áo sơ mi", price: 250000 };
let pants = { id: "P002", name: "Quần tây", price: 400000 };
let order = {
    orderId: "ORD001",
    customerName: "Nguyễn Văn A",
    items: [
        { product: shirt, quantity: 2 },
        { product: pants, quantity: 1 }
    ],
    note: "Giao sau 18h"
};
printOrder(order);
//# sourceMappingURL=PTIT_CNTT2_IT104_Session04_Bai08.js.map