'use client';
import { useRouter } from 'next/navigation';

type Props = {}

export default function Aboutpage() {
    const router =  useRouter();
  return (
    <div>
        <h1 className='text-3xl font-bold underline text-center  text-blue-500'>
            This is About page
        </h1>
        <p>
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis,
         enim assumenda veniam ratione tempore dolor quaerat nemo alias magnam fugit
          quis excepturi maxime odit nostrum natus ad necessitatibus hic corporis.
        </p>
        <button 
        onClick={()=>router.push('/')} 
        className='mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600'>
                Click Me
        </button>
    </div>
  )
}