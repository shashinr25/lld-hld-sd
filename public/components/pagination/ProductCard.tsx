type Props = {
    product: {
        thumbnail: string;
        title: string;
    }
}

function ProductCard(props: Props) {
    const { thumbnail, title } = props.product;
    return (
        <>
            <div className="product-card">
                <img src={thumbnail} alt={title}/>
                <div className="product-title"> {title} </div>
            </div>
        </>
    )
}

export default ProductCard;