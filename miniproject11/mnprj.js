let products = [
{ id: "P01", name: "Laptop MacBook Pro M3", price: 2000, category: "Laptop", inStock: true },
{ id: "P02", name: "Chuột không dây Logitech", price: 45, category: "Phụ kiện", inStock: true },
{ id: "P03", name: "Bàn phm cơ Keychron", price: 95, category: "Phụ kiện", inStock: false },
{ id: "P04", name: "Man hinh Dell UltraSharp", price: 450, category: "Man hinh", inStock: true },
{ id: "P05", name: "Tai nghe Sony WH-1000XM5", price: 350, category: "Phụ kiện", inStock: true }
];

let inputId = products.find((product)=>{
   if (product.id ==="P03") {
    console.log(`id : ${product.id} name: ${product.name} price: ${product.price} category: ${product.category} inStock: ${product.inStock}`);
   }else{
    console.log("Không tìm thấy");
   }
});

let allTrue = products.every((product)=>{
    product.price > 0;
    if (product === "true") {
        console.log("Dữ liệu bảng giá hợp lệ");
    }else{
        console.log("Phát hiện sản phẩm chưa cập nhật giá");
    }
})

