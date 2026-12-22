import React from "react";
import GoodsCard from "./GoodsCard";

const goods = [
    { id: 1, name: "Яблуко", price: 45, image: "img/apple.jpg" },
    { id: 2, name: "Груша", price: 90, image: "img/pear.jpg" },
    { id: 3, name: "Банан", price: 65, image: "img/banana.jpg" },
    { id: 4, name: "Апельсин", price: 75, image: "img/orange.jpg" },
    { id: 5, name: "Авокадо", price: 190, image: "img/avocado.jpg" },
    { id: 6, name: "Полуниця", price: 220, image: "img/strawberry.jpg" }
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
