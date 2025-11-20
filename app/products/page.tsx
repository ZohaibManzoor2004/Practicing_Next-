import React from 'react';
import { Product } from '../types';
import Link from 'next/link';

type Props = {}

export default async function ProductsPage() {
    const products = await fetch("https://dummyjson.com/products")
    .then((res) =>  res.json())
    .then((data) => data);
    console.log("the Products Data is: ", products);
  return (
    <div>
        <h1 className='text-2x1 font-bold'>
            Products Page
        </h1>
        <ul className='mt-4 space-y-2 flex flex-col'>
            {
                products.products.map((product: Product) => (
                    <li key={product.id} className='border p-4 rounded hover:shadow-lg'>
                        <Link href={`/products/${product.id}`}>
                        <h2 className='text-xl font-semibold'>{product.title}</h2>
                        <img src={`${product.thumbnail}`} alt={product.title} className='w-32 h-32 object-cover my-2'/>
                        <p className='text-gray-600'>{product.description}</p>
                        <p className='text-blue-500 font-bold'>${product.price}</p>
                        </Link>
                    </li>
                ))
            }
        </ul>
    </div>
  )
}

 