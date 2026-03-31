import {Link, useLoaderData} from 'react-router-dom';

export default function Product(){
    const product = useLoaderData();
    console.log(product)
    return (
        <div>
            <img src={product.img}/>
            <h2>{product.name}</h2>
            <h2>{product.description}</h2>
            <h2>{product.price}</h2>
        </div>
    );
}