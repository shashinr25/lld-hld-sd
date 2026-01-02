import { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from './ProductCard';

function Products() {

    const PRODUCTS_URL = 'https://dummyjson.com/products/?limit=500';
    let productsPerPage = 10;
    const [productsList, setProductsList] = useState({
        products: []
    });
    const [start, setStart] = useState(0);
    const [end, setEnd] = useState(productsPerPage);
    let fetchData = () => {
        axios.get(PRODUCTS_URL).then((result) => {
            setProductsList(result.data)
        })
    };

    let pages = Math.ceil(productsList.products.length / productsPerPage);

    useEffect(() => {
        fetchData();
    }, []);

    let handlePage = (n: number) => {
        setStart(n);
        setEnd(n + productsPerPage)
    }

    return (
        <>
            <div className='product-pagination'>
                {
                    [...Array(pages).keys()].map((n) => (
                        <button className='page-number' key={n} onClick={() => handlePage(n)}> {n} </button>
                    ))
                }
            </div>

            <div className='products-container'>
                {
                    
                    productsList.products.slice(start, end).map((prod) => {
                        return <ProductCard product={prod}/>
                    })
                }
            </div>
        </>
        
    )
}

export default Products;