import {useState} from 'react'
import NetflixLogo from '../assets/NetflixLogo'
import LoginInput from '../components/LoginInput'
import { Link } from 'react-router-dom'

const Login = () => {

    const [email, setemail] = useState("")  
    const [password, setpassword] = useState("")

    console.log(email,password)

    const handlegooglelogin = async () => { 
      window.location.href="http://localhost:5000/auth/google"
     }
    return (
        <div className=' h-[100svh] font-netflix text-3xl flex justify-center items-center text-[#737373] ' >

            <div className='w-[90%] lg:w-[40%] flex flex-col justify-center gap-5 ' >

                <NetflixLogo size="160" />
                <div className='w-full flex flex-col justify-center gap-2 ' >
                    <LoginInput value={email} setvalue={setemail} type="text" placeholder="Enter Email" error="" />
                    <LoginInput value={password} setvalue={setpassword} type="password" placeholder="Enter Password" error="" />

                    <button className='bg-[#d22f26] text-[#ffffff] font-semibold text-[20px] py-3 w-full rounded-sm ' >Start</button>

                    <div className='text-[18px] flex items-center justify-center pt-1 gap-1 ' >
                        <p>New to Netflix?</p>
                        <button className='text-white font-semibold cursor-default '  >SignUp Now</button>
                    </div>

                </div>
                <button onClick={handlegooglelogin} className='w-full border-2 border-[#ffffff] rounded-sm py-1.5 text-[20px] flex items-center justify-center gap-2 text-white ' >
                       <svg
      xmlns="http://www.w3.org/2000/svg"
      width={35}
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M21.8055 10.0415H21V10H12V14H17.6515C16.827 16.3285 14.6115 18 12 18C8.6865 18 6 15.3135 6 12C6 8.6865 8.6865 6 12 6C13.5295 6 14.921 6.577 15.9805 7.5195L18.809 4.691C17.023 3.0265 14.634 2 12 2C6.4775 2 2 6.4775 2 12C2 17.5225 6.4775 22 12 22C17.5225 22 22 17.5225 22 12C22 11.3295 21.931 10.675 21.8055 10.0415Z"
        fill="#FFC107"
      />
      <path
        d="M3.15295 7.3455L6.43845 9.755C7.32745 7.554 9.48045 6 12 6C13.5295 6 14.921 6.577 15.9805 7.5195L18.809 4.691C17.023 3.0265 14.634 2 12 2C8.15895 2 4.82795 4.1685 3.15295 7.3455Z"
        fill="#FF3D00"
      />
      <path
        d="M12 22.0001C14.583 22.0001 16.93 21.0116 18.7045 19.4041L15.6095 16.7851C14.572 17.5746 13.3038 18.0015 12 18.0001C9.39903 18.0001 7.19053 16.3416 6.35853 14.0271L3.09753 16.5396C4.75253 19.7781 8.11353 22.0001 12 22.0001Z"
        fill="#4CAF50"
      />
      <path
        d="M21.8055 10.0415H21V10H12V14H17.6515C17.2571 15.1082 16.5467 16.0766 15.608 16.7855L15.6095 16.7845L18.7045 19.4035C18.4855 19.6025 22 17 22 12C22 11.3295 21.931 10.675 21.8055 10.0415Z"
        fill="#1976D2"
      />
    </svg>

                    Continue with Google
                </button>

            </div>

        </div>
    )
}

export default Login