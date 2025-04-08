import CredentialNav from '@/shared/navbar/CredentialNav';
import SignInForm from './SignInForm';
import img from '../../assets/images/signIn.png'

const SignIn = () => {
    return (
        <div className=''>
        <CredentialNav/>
        <div className="flex lg:flex-row flex-col justify-center items-center w-10/12 mx-auto lg:min-h-screen">
            <div className=" lg:w-1/2 hidden md:block">
                <img src={img} alt="" className='' />
            </div>
            <div className="lg:w-1/2 w-full mx-auto">
                <SignInForm/>
            </div>
        </div>
    </div>
    );
};

export default SignIn;