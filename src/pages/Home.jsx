import { useEffect } from 'react'
import Lenis from "@studio-freight/lenis";
import NetflixLogo from '../assets/NetflixLogo'
import NetflixAvatar from '../assets/NetflixAvatar'
import GridIcon from '../assets/GridIcon'
import PlayIcon from '../assets/PlayIcon'

const Home = () => {
    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,          // smoothness
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Netflix-like
            smoothWheel: true,
            smoothTouch: false,     // keep false for mobile
        });

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        return () => {
            lenis.destroy();
        };
    }, []);

    return (
        <div className="text-white h-[100svh] font-netflix ">
            <div className="w-screen z-1 p-5 navbar fixed top-0 flex items-center justify-between " >
                <div className='flex items-center gap-9' >
                    <NetflixLogo size="140" />
                    <div className='flex items-center gap-7' >
                        <button className='text-[20px]' >Home</button>
                        <button className='text-[20px]' >TV Series</button>
                        <button className='text-[20px]' >Movies</button>
                        <button className='text-[20px]' >New & Popular</button>
                        <button className='text-[20px]' >My List</button>

                    </div>

                </div>

                <div className='flex items-center gap-5' >
                    <button>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="35"

                            viewBox="0 0 24 24"
                            fill="none"
                        >
                            <path
                                fillRule="evenodd"
                                clipRule="evenodd"
                                d="M11 18C14.866 18 18 14.866 18 11C18 7.13401 14.866 4 11 4C7.13401 4 4 7.13401 4 11C4 14.866 7.13401 18 11 18ZM11 20C13.1138 20 15.0574 19.2713 16.5932 18.0514C17.164 17.598 17.6785 17.0768 18.1245 16.5C19.3003 14.9791 20 13.0712 20 11C20 6.02944 15.9706 2 11 2C6.02944 2 2 6.02944 2 11C2 15.9706 6.02944 20 11 20Z"
                                fill="white"
                            />
                            <path
                                d="M21.826 20.674C21.9225 20.5775 21.9238 20.4213 21.8288 20.3233L18.1245 16.5C17.6785 17.0768 17.164 17.598 16.5932 18.0514L20.3232 21.8213C20.4207 21.9199 20.5797 21.9203 20.6777 21.8223L21.826 20.674Z"
                                fill="white"
                            />
                        </svg>
                    </button>
                    <button className='hidden' >
                        <GridIcon size="40" />
                    </button>

                    <button>
                        <NetflixAvatar size={40} />
                    </button>
                </div>
            </div>



            <div
                className="text-white h-[100svh] bg-cover bg-bottom bg-no-repeat flex items-center fade-mask   "
                style={{
                    backgroundImage: `url("https://occ-0-2484-3646.1.nflxso.net/dnm/api/v6/6AYY37jfdO6hpXcMjf9Yu5cnmO0/AAAABX03H2peDlghCRzXn2RuLvwwRas6tRDq9Bg8z8oJ3L8S-tP1GrqGjGLP6dxZ4IB311Rucm3GyQE8Hc35R5-fu3E7XomQyBOuwM_h.jpg?r=8be")`
                }}
            >

                <div className='w-[37%] flex flex-col justify-center gap-3 mx-10 ' >
                    <img draggable={false} className="  select-none pointer-events-none" src="/SeriesLogo.svg" alt="" />
                    <h1 className='text-3xl font-semibold' >Watch Season 05 now</h1>
                    <p className='text-xl w-full ' >When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.</p>
                    <div className='flex items-center gap-3' >
                        <button className='flex items-center font-semibold justify-center  text-[20px] px-5 py-2 gap-3 rounded-sm text-black bg-white ' >
                            <PlayIcon size={25} />
                            Play
                        </button>
                        <button className='flex items-center font-semibold justify-center  text-[20px] px-5 py-2 gap-3 rounded-sm text-white bg-[#323232] ' >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="30"
                                viewBox="0 0 24 24"
                                fill="none"

                            >
                                <path
                                    d="M12 17C12.2833 17 12.521 16.904 12.713 16.712C12.905 16.52 13.0007 16.2827 13 16V12C13 11.7167 12.904 11.4793 12.712 11.288C12.52 11.0967 12.2827 11.0007 12 11C11.7173 10.9993 11.48 11.0953 11.288 11.288C11.096 11.4807 11 11.718 11 12V16C11 16.2833 11.096 16.521 11.288 16.713C11.48 16.905 11.7173 17.0007 12 17ZM12 9C12.2833 9 12.521 8.904 12.713 8.712C12.905 8.52 13.0007 8.28267 13 8C12.9993 7.71733 12.9033 7.48 12.712 7.288C12.5207 7.096 12.2833 7 12 7C11.7167 7 11.4793 7.096 11.288 7.288C11.0967 7.48 11.0007 7.71733 11 8C10.9993 8.28267 11.0953 8.52033 11.288 8.713C11.4807 8.90567 11.718 9.00133 12 9ZM12 22C10.6167 22 9.31667 21.7373 8.1 21.212C6.88334 20.6867 5.825 19.9743 4.925 19.075C4.025 18.1757 3.31267 17.1173 2.788 15.9C2.26333 14.6827 2.00067 13.3827 2 12C1.99933 10.6173 2.262 9.31733 2.788 8.1C3.314 6.88267 4.02633 5.82433 4.925 4.925C5.82367 4.02567 6.882 3.31333 8.1 2.788C9.318 2.26267 10.618 2 12 2C13.382 2 14.682 2.26267 15.9 2.788C17.118 3.31333 18.1763 4.02567 19.075 4.925C19.9737 5.82433 20.6863 6.88267 21.213 8.1C21.7397 9.31733 22.002 10.6173 22 12C21.998 13.3827 21.7353 14.6827 21.212 15.9C20.6887 17.1173 19.9763 18.1757 19.075 19.075C18.1737 19.9743 17.1153 20.687 15.9 21.213C14.6847 21.739 13.3847 22.0013 12 22ZM12 20C14.2333 20 16.125 19.225 17.675 17.675C19.225 16.125 20 14.2333 20 12C20 9.76667 19.225 7.875 17.675 6.325C16.125 4.775 14.2333 4 12 4C9.76667 4 7.875 4.775 6.325 6.325C4.775 7.875 4 9.76667 4 12C4 14.2333 4.775 16.125 6.325 17.675C7.875 19.225 9.76667 20 12 20Z"
                                    fill="#ffffff"
                                />
                            </svg>
                            More Info
                        </button>
                    </div>
                </div>

                <div className=' absolute right-0 bottom-10 w-[150px] flex items-center py-1 px-3 text-2xl border-l-2 border-white bg-[#323232] ' >
                    U/A 16+
                </div>

            </div>

            <div className='w-screen h-screen bg-[#010101]' ></div>


        </div>
    )
}

export default Home
