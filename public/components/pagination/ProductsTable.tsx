import './index.less';
import { useEffect, useState } from 'react';
import axios from 'axios';
import TableList from './TableList';

function ProductsTable() {
    const PRODUCTS_URL = 'https://dummyjson.com/products';
    const [productsList, setProductsList] = useState({
        products: []
    });
    let fetchData = () => {
        axios.get(PRODUCTS_URL).then((result) => {
            setProductsList(result.data)
        })
    };

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <>
            <div className="products">
                <table /* border={1} */ className="products-table">
                    <thead>
                        <tr>
                            <th> Title </th>
                            <th> Price </th>
                            <th> Brand</th>
                        </tr>
                    </thead>
                    <tbody>
                        <TableList productsList={productsList}/>
                    </tbody>
                </table>
            </div>
        </>
    )
}

export default ProductsTable;