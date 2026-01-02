type Props = {
    product: {
        title: string;
        thumbnail: string;
    }
}
function NewProductCard(props: Props) {
    const { thumbnail, title } = props.product;
    return (
        <div className="product-card">
            <img src={thumbnail} alt={title}/>
            <div> {title} </div>
        </div>
    )
}

export default NewProductCard;