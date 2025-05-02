import error from '@/assets/images/error.png';
import { Link } from 'react-router-dom';

const Error = () => {
    return (
        <div className='min-h-screen flex flex-col justify-center items-center gap-5'>
            <p className="text-xl lg:text-3xl font-bold text-red-500">Payment Error!!!</p>
            <img src={error} className='w-1/3 lg:w-auto' alt="" />
            <Link to={'/'}>
                <button className="bg-red-500 p-4 text-white rounded-lg">Go to Homepage</button>
            </Link>
        </div>
    );
};

export default Error;