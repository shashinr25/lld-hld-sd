interface Props {
    productsList: {
        products: {
            title: string;
            price: number;
            brand: string;
            images: any
        }[]
    }
}
function TableList(props: Props) {
    const { productsList } = props
    return (
        <>
            {
                productsList.products.map((prod) => {
                    return  (
                        <tr key={prod.title}>
                            <td> {prod.title} </td>
                            <td> {prod.price} </td>
                            <td> <img src={prod?.images?.[0]} alt={prod.title}/> </td>
                        </tr>
                    )
                })
            }
        </>
    )
}

export default TableList;