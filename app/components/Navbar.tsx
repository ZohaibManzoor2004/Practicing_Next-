'use client';
type Props = {}
import Link from 'next/link';
import { usePathname } from 'next/navigation'
export default function Navbar() {
    const pathname = usePathname();
    
    const items = [
        {
            name: 'Home',
            url: '/'
        },
        {
            name: 'about',
            url: '/about'
        },
        {
            name: 'products',
            url: '/products'
        },
        {
            name: 'users',
            url: '/users'
        }
    ]
    return (
        <div>
            <nav>
                {
                    <ul className="flex gap-4 mb-4 border p-4 rounded">
                        {items.map((item) => (
                            <li key={item.name}>
                                <Link href={item.url}
                                    className={
                                        pathname == item.url ? "text-blue-500 hover:underline"
                                            : "text-black hover:underline"
                                    }>
                                    {item.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                }
            </nav>
        </div>
    )
}