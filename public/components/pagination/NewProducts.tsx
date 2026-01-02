import { useEffect, useState } from 'react';
import axios from 'axios';
import NewProductCard from './NewProductCard';

function NewProducts() {
    const [ products, setProducts] = useState({
        products: []
    });
    const [currentPage, setCurrentPage] = useState(0);
    const [start, setStart] = useState(currentPage);
    const [end, setEnd] = useState(10);
    const URL = 'https://dummyjson.com/products/?limit=500';
    const productsLimit = 10;

    let fetchProducts = () => {
        axios.get(URL)
            .then((result) => {
                setProducts(result.data)
            })
    }

    useEffect(() => {
        fetchProducts()
    }, [])

    useEffect(() => {
        setStart(currentPage*10)
        setEnd((currentPage*10)+10)
    }, [currentPage])

    let handlePagination = (n: number) => {
        setCurrentPage(n)
    }

    const pages = Math.ceil(products.products.length/productsLimit);

    return (
        <>
            <div className='product-pagination'>
                {
                    [...Array(pages).keys()].map((n) => {
                        return <button className='page-number' onClick={() => handlePagination(n)}> {n} </button>
                    })
                }
            </div>
            <div className='products-container'>
                {
                    products.products.slice(start, end).map((prod) => {
                        return <NewProductCard product={prod}/>
                    })
                }
            </div>
        </>
    )
}

export default NewProducts;

// interface Props {
//     start: () => void;
//     stop: () => void;
//     reset: () => void;
//     isRunning: boolean;
//     seconds: number
// }

// const {start, stop, rest, isRunning, seconds} = useTimer()