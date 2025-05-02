import success from '@/assets/images/debit-card.png';
import { Link } from 'react-router-dom';

const Success = () => {
    return (
        <div className='min-h-screen flex flex-col justify-center items-center gap-5'>
            <img src={success} className='w-1/3 lg:w-auto' alt="" />
            <p className="text-xl lg:text-3xl font-bold text-primary">You've successfully purchase the plan</p>
            <Link to={'/home'}>
                <button className="bg-primary px-16 p-4 text-white rounded-lg">Go to Dashboard</button>
            </Link>
        </div>
    );
};

export default Success;