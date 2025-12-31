import React from "react";
import { useState } from "react";

const LoginInput = (props) => {
    const isPassword = props.type === "password";
    const hasError = Boolean(props.error);

    const [pass, setpass] = useState(false)
    const handletoggle = () => { 
        pass?setpass(false):setpass(true)
     }

     const handlechange = (e) => { 
        props.setvalue(e.target.value)
      }

    return (
        <div className="w-full">
            {isPassword ? (
                <div className="w-full">

                    <div className="relative flex flex-col justify-center" >
                        <button onClick={handletoggle} className="absolute right-2.5 " >
                            {pass ? (
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width={35}
                                    viewBox="0 0 24 24"
                                    fill="none"
                                >
                                    <path
                                        d="M11.5 18C15.5 18 18.96 15.78 20.74 12.5C18.96 9.22 15.5 7 11.5 7C7.50001 7 4.04001 9.22 2.26001 12.5C4.04001 15.78 7.50001 18 11.5 18ZM11.5 6C16.06 6 20 8.65 21.86 12.5C20 16.35 16.06 19 11.5 19C6.94001 19 3.00001 16.35 1.14001 12.5C3.00001 8.65 6.94001 6 11.5 6ZM11.5 8C14 8 16 10 16 12.5C16 15 14 17 11.5 17C9.00001 17 7.00001 15 7.00001 12.5C7.00001 10 9.00001 8 11.5 8ZM11.5 9C10.5718 9 9.68152 9.36875 9.02514 10.0251C8.36876 10.6815 8.00001 11.5717 8.00001 12.5C8.00001 13.4283 8.36876 14.3185 9.02514 14.9749C9.68152 15.6313 10.5718 16 11.5 16C12.4283 16 13.3185 15.6313 13.9749 14.9749C14.6313 14.3185 15 13.4283 15 12.5C15 11.5717 14.6313 10.6815 13.9749 10.0251C13.3185 9.36875 12.4283 9 11.5 9Z"
                                        fill="#737373"
                                    />
                                </svg>
                            ) : (
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width={35}
                               
                                    viewBox="0 0 24 24"
                                    fill="none"
                                >
                                    <path
                                        d="M2.54001 4.71L3.25001 4L20 20.75L19.29 21.46L15.95 18.11C14.58 18.68 13.08 19 11.5 19C6.94001 19 3.00001 16.35 1.14001 12.5C2.11001 10.5 3.63001 8.83 5.50001 7.68L2.54001 4.71ZM11.5 18C12.79 18 14.03 17.77 15.17 17.34L14.05 16.21C13.32 16.71 12.45 17 11.5 17C9.00001 17 7.00001 15 7.00001 12.5C7.00001 11.55 7.29001 10.68 7.79001 9.95L6.24001 8.41C4.56566 9.38547 3.18949 10.7997 2.26001 12.5C4.04001 15.78 7.50001 18 11.5 18ZM20.74 12.5C18.96 9.22 15.5 7 11.5 7C10.35 7 9.23001 7.19 8.19001 7.53L7.41001 6.75C8.68001 6.26 10.06 6 11.5 6C16.06 6 20 8.65 21.86 12.5C20.9513 14.3858 19.5438 15.987 17.79 17.13L17.07 16.4C18.6 15.44 19.87 14.1 20.74 12.5ZM11.5 8C14 8 16 10 16 12.5C16 13.32 15.78 14.08 15.4 14.74L14.66 14C14.88 13.54 15 13.04 15 12.5C15 11.5717 14.6313 10.6815 13.9749 10.0251C13.3185 9.36875 12.4283 9 11.5 9C10.96 9 10.46 9.12 10 9.34L9.26001 8.6C9.92001 8.22 10.68 8 11.5 8ZM8.00001 12.5C8.00001 13.4283 8.36876 14.3185 9.02514 14.9749C9.68152 15.6313 10.5718 16 11.5 16C12.17 16 12.79 15.81 13.32 15.5L8.50001 10.68C8.19001 11.21 8.00001 11.83 8.00001 12.5Z"
                                        fill="#737373"
                                    />
                                </svg>
                            )}



                        </button>

                        <input
                        onChange={(e)=>{handlechange(e)}}
                            value={props.value}
                            type={pass?"text":"password"}
                            placeholder={props.placeholder}
                            className={`
              w-full p-3 text-[20px] font-semibold outline-none
              placeholder:text-[#737373]
              border-2 rounded-sm transition
              ${hasError
                                    ? "border-[#d22f26] text-[#d22f26] focus:text-[#ffffff] focus:border-white "
                                    : "border-[#737373] focus:text-[#ffffff] focus:border-white"
                                }
            `}
                        />

                    </div>
                    <div className="h-[19px] pt-0.5 text-[16px] text-[#d22f26]">
                        {props.error}
                    </div>
                </div>
            ) : (
                <div className="w-full">
                    <input
                    onChange={(e)=>{handlechange(e)}}
                        value={props.value}
                        type="text"
                        placeholder={props.placeholder}
                        className={`
              w-full p-3 text-[20px] font-semibold outline-none
              placeholder:text-[#737373]
              border-2 rounded-sm transition
              ${hasError
                                ? "border-[#d22f26] text-[#d22f26] focus:text-[#ffffff] focus:border-white "
                                : "border-[#737373] focus:text-[#ffffff] focus:border-white"
                            }
            `}
                    />
                    <div className="h-[19px] pt-0.5 text-[16px] text-[#d22f26]">
                        {props.error}
                    </div>
                </div>
            )}
        </div>
    );
};

export default LoginInput;
