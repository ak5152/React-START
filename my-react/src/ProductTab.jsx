import Product from "./Product.jsx";

function ProductTab(){
    
    return (
        <>
        <Product title = "phone" price = {30000} features = {["ashu", "shikhar", "akshat"]}/>
        <Product title = "laptop" price ={40000}/>
        <Product title =  "pen" price = {10000}/>
        </>
    );
}

export default ProductTab;