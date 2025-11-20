import { User } from '@/app/types'
const SECRET_KEY = process.env.SECRET_KEY as string;
import initData from './data.json';
type Props = {}

const Users: User[] = initData;
export async function GET() {
  return new Response(JSON.stringify(Users), {
     status: 200,
     headers: {
     'Content-Type': 'application/json',
     }
    });
}

export async function POST(request: Request) {
  console.log('Inside POST method');
  const authHeader = request.headers.get('Authorization');
  if (authHeader !== `Bearer ${SECRET_KEY}`) {
    return new Response(JSON.stringify({ message: 'Unauthorized' }), {
      status: 401,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }
  const { name } = await request.json();
  const newUser: User = {
    id: Users.length + 1,  
    name,
  };
  Users.push(newUser);  
  return new Response(JSON.stringify(newUser), {
    status: 201,
    headers: {  
      'Content-Type': 'application/json',
    },
  });

}
