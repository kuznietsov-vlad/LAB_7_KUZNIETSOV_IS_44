import React from "react";
import Header from "./components/Header";
import Content from "./components/Content";
import Image from "./components/Image";
import Goods from "./components/Goods";

function App() {
    return (
        <div className="page">
            <Header />
            <Content />
            <Image />
            <Goods />
        </div>
    );
}

export default App;
