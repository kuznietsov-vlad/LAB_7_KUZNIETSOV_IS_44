import React from "react";
import GoodsCard from "./GoodsCard";

const goods = [
    { id: 1, name: "Боксерські рукавиці", price: 1450, image: "img/gloves.png" },
    { id: 2, name: "Гітара", price: 4200, image: "img/guitar.png" },
    { id: 3, name: "Навушники", price: 1999, image: "img/headphones.png" },
    { id: 4, name: "Рюкзак", price: 1300, image: "img/backpack.png" },
    { id: 5, name: "Келих для мартіні", price: 180, image: "img/glass.png" },
    { id: 6, name: "Сковорідка", price: 650, image: "img/pan.png" }
];

function Goods() {
    return (
        <section>
            <h2>Товари</h2>
            <div className="goods">
                {goods.map((item) => (
                    <GoodsCard
                        key={item.id}
                        name={item.name}
                        price={item.price}
                        image={item.image}
                    />
                ))}
            </div>
        </section>
    );
}

export default Goods;
