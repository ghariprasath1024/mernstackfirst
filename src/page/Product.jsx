import React from "react";
import '../style/Product.css';
import Navbar from "../Components/Navbar";
const Product = () => {
    const data =
        [
            {
                "id": 1,
                "name": "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
                "price": 119.95,
                "description": "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
                "stock": 100,
                "image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
            },
            {
                "id": 2,
                "name": "Mens Casual Premium Slim Fit T-Shirts ",
                "price": 22.3,
                "description": "Slim-fitting style, contrast raglan long sleeve, three-button henley placket, light weight & soft fabric for breathable and comfortable wearing. And Solid stitched shirts ",
                "stock": 200,
                "image": "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_t.png",
            },
            {
                "id": 3,
                "name": "Mens Cotton Jacket",
                "price": 55,
                "description": "great outerwear jackets for Spring/Autumn/Winter, suitable for many occasions, such as working, hiking, camping, mountain/rock climbing, cycling, traveling or other outdoors. ",
                "stock": 100,
                "image": "https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_t.png",
            }
        ]
    return (
        <div>
            <Navbar />
            <div className="product-container">
                {
                    data.map((item, index) => {
                        return (
                            <div className="product" key={index}>
                                <h2>{item.name}</h2>
                                <p>{item.description}</p>
                                <p>Price: ${item.price / 100}</p>
                                <p>Stock: {item.stock}</p>
                                <img src={item.image} alt={item.name} />
                                <button className="btn btn-secondary">Buy Now</button>
                                <button className="btn">Add to Cart</button>
                            </div>
                        )
                    })
                }
            </div>
        </div>
    );
};

export default Product;