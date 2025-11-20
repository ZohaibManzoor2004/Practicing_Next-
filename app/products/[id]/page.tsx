type Props = {
    params: Promise<{id: string}>
}


const getProduct = async (id: string) => {
    const product = await fetch(`https://dummyjson.com/products/${id}`)
    .then((res) => res.json())
    .then((data) => data)
    .catch((err) => console.log("the error is: ", err));
    return product;
}

export default async function ProductsPage( props: Props) {
    const {params } = props;
    const id = (await params).id;
    const product = await getProduct(id);
    console.log("the Product Data is: ", product);

  return (
        <div className="max-w-4xl mx-auto p-6">
            {/* Header Section */}
            <div className="flex justify-between items-start mb-6">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">{product.title}</h1>
                    <p className="text-gray-600 mt-2">{product.description}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    product.availabilityStatus === 'In Stock' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                }`}>
                    {product.availabilityStatus}
                </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left Column - Image */}
                <div>
                    <img 
                        src={product.thumbnail} 
                        alt={product.title} 
                        className="w-full h-96 object-cover rounded-lg shadow-md"
                    />
                    
                    {/* Additional Images if available */}
                    {product.images && product.images.length > 0 && (
                        <div className="grid grid-cols-4 gap-2 mt-4">
                            {product.images.slice(0, 4).map((image: string, index: number) => (
                                <img 
                                    key={index}
                                    src={image} 
                                    alt={`${product.title} ${index + 1}`}
                                    className="w-20 h-20 object-cover rounded cursor-pointer border"
                                />
                            ))}
                        </div>
                    )}
                </div>

                {/* Right Column - Product Details */}
                <div className="space-y-6">
                    {/* Pricing Section */}
                    <div className="bg-gray-50 p-4 rounded-lg">
                        <div className="flex items-center gap-4 mb-2">
                            <span className="text-3xl font-bold text-blue-600">
                                ${product.price}
                            </span>
                            {product.discountPercentage > 0 && (
                                <>
                                    <span className="text-lg text-gray-500 line-through">
                                        ${(product.price / (1 - product.discountPercentage / 100)).toFixed(2)}
                                    </span>
                                    <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-sm font-medium">
                                        {product.discountPercentage}% OFF
                                    </span>
                                </>
                            )}
                        </div>
                        
                        {/* Rating */}
                        <div className="flex items-center gap-2 mb-4">
                            <div className="flex items-center">
                                {[...Array(5)].map((_, i) => (
                                    <span 
                                        key={i} 
                                        className={`text-lg ${
                                            i < Math.floor(product.rating) 
                                                ? 'text-yellow-400' 
                                                : 'text-gray-300'
                                        }`}
                                    >
                                        ★
                                    </span>
                                ))}
                            </div>
                            <span className="text-gray-600">({product.rating})</span>
                            <span className="text-gray-500">•</span>
                            <span className="text-gray-600">{product.reviews?.length || 0} reviews</span>
                        </div>

                        {/* Stock Information */}
                        <div className="flex items-center gap-4 text-sm">
                            <span className={`font-medium ${
                                product.stock > 50 ? 'text-green-600' : 
                                product.stock > 10 ? 'text-yellow-600' : 'text-red-600'
                            }`}>
                                {product.stock} in stock
                            </span>
                            <span className="text-gray-500">•</span>
                            <span className="text-gray-600">SKU: {product.sku}</span>
                        </div>
                    </div>

                    {/* Key Specifications */}
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                            <h3 className="font-semibold text-gray-900 mb-2">Product Details</h3>
                            <ul className="space-y-2 text-gray-600">
                                <li className="flex justify-between">
                                    <span>Category:</span>
                                    <span className="capitalize font-medium">{product.category}</span>
                                </li>
                                <li className="flex justify-between">
                                    <span>Weight:</span>
                                    <span className="font-medium">{product.weight} units</span>
                                </li>
                                {product.dimensions && (
                                    <>
                                        <li className="flex justify-between">
                                            <span>Dimensions:</span>
                                            <span className="font-medium">
                                                {product.dimensions.width} × {product.dimensions.height} × {product.dimensions.depth}
                                            </span>
                                        </li>
                                    </>
                                )}
                                <li className="flex justify-between">
                                    <span>Min. Order:</span>
                                    <span className="font-medium">{product.minimumOrderQuantity} units</span>
                                </li>
                            </ul>
                        </div>

                        {/* Policies */}
                        <div>
                            <h3 className="font-semibold text-gray-900 mb-2">Policies & Shipping</h3>
                            <ul className="space-y-2 text-gray-600">
                                <li className="flex justify-between">
                                    <span>Warranty:</span>
                                    <span className="font-medium">{product.warrantyInformation}</span>
                                </li>
                                <li className="flex justify-between">
                                    <span>Shipping:</span>
                                    <span className="font-medium">{product.shippingInformation}</span>
                                </li>
                                <li className="flex justify-between">
                                    <span>Returns:</span>
                                    <span className="font-medium">{product.returnPolicy}</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Tags */}
                    {product.tags && product.tags.length > 0 && (
                        <div>
                            <h3 className="font-semibold text-gray-900 mb-2">Tags</h3>
                            <div className="flex flex-wrap gap-2">
                                {product.tags.map((tag: string, index: number) => (
                                    <span 
                                        key={index}
                                        className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex gap-4 pt-4">
                        <button className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition duration-200">
                            Add to Cart
                        </button>
                        <button className="flex-1 border border-gray-300 text-gray-700 py-3 px-6 rounded-lg font-semibold hover:bg-gray-50 transition duration-200">
                            Buy Now
                        </button>
                    </div>
                </div>
            </div>

            {/* Reviews Section */}
            {product.reviews && product.reviews.length > 0 && (
                <div className="mt-12">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Customer Reviews</h2>
                    <div className="space-y-4">
                        {product.reviews.slice(0, 3).map((review: any, index: number) => (
                            <div key={index} className="border-b border-gray-200 pb-4">
                                <div className="flex items-center gap-2 mb-2">
                                    <span className="font-semibold">{review.reviewerName}</span>
                                    <div className="flex">
                                        {[...Array(5)].map((_, i) => (
                                            <span 
                                                key={i} 
                                                className={`text-sm ${
                                                    i < review.rating ? 'text-yellow-400' : 'text-gray-300'
                                                }`}
                                            >
                                                ★
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <p className="text-gray-600">{review.comment}</p>
                                <span className="text-sm text-gray-500">{review.date}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}