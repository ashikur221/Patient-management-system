import CredentialNav from '@/shared/navbar/CredentialNav';
import img from "../../assets/images/signIn.png"
import SignUpForm from './SignUpForm';

const SignUp = () => {
    return (
        <div>
            <CredentialNav/>
            <div className="flex lg:flex-row flex-col justify-center items-center w-10/12 mx-auto lg:min-h-screen">
                <div className=" lg:w-1/2 hidden md:block">
                    <img src={img} alt="" className='' />
                </div>
                <div className="lg:w-1/2 w-11/12 mx-auto ">
                    <SignUpForm/>
                </div>
            </div>
        </div>
    );
};

export default SignUp;