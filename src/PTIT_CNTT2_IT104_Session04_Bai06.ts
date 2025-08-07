interface Product {
    id: string;
    name: string;
    price: number;
    category: {
        id: string;
        name: string;
    };
    discount?: number;
};

let listProduct: Product[] = [
    {
    id: "1",
    name: "Áo sơ mi",
    price: 300000,
    category: {
        id: "01",
        name: "Thời trang nam"
    },
    discount: 10
    },
    {
    id: "3",
    name: "Áo sơ mi",
    price: 400000,
    category: {
        id: "02",
        name: "Thời trang nam"
    },
    discount: 20
    },
    {
    id: "2",
    name: "Quần jean",
    price: 500000,
    category: {
        id: "02",
        name: "Thời trang nam"
    },
    discount: 15
    }
];

function getFinalPrice(product: Product) {
    if (product.discount === undefined) {
        return product.price;
    } 
    else {
        return product.price * (1 - product.discount / 100);
    }
}

function printProductInfor(product: Product) {
    console.log(`Tên: ${product.name}  Giá gốc: ${product.price}VND  Giá sau giảm: ${getFinalPrice(product)}VND  Danh mục: ${product.category.name}`);
}

listProduct.forEach((product) => {
    printProductInfor(product);
});
