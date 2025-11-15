import "./Product.css";

function Product({title, price, features=[]}){
    let styles = {backgroundColor : "blue"};
    return(
        <div className="Product" style={styles}>
            <h3>{title}</h3>
            <h5>price : {price}</h5>
            {price > 30000 && <p>discount of 5%</p>}
        </div>
    );
}

export default Product;