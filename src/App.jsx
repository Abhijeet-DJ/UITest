import React from 'react'
import { useState, useEffect } from 'react'



function App() {

  const [active, setActive] = useState("");
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });

  useEffect(() => {
    const elem = document.getElementById(active);
    if (elem) {
      setIndicatorStyle({
        left: elem.offsetLeft,
        width: elem.offsetWidth,
      });
    }
  }, [active]);

  const handleClick = (id) => {
    setActive(id);
  };

  const handleImgSlideLeft = () => {
    let elem = document.getElementById('photo');
    let left, width;
    left = elem.offsetLeft,
      width = elem.offsetWidth,

      elem.style.transform = `translateX(-${width + 30}px)`;
    elem.style.transition = 'transform 1s ease-in-out';
  }

  const handleImgSlideRight = () => {
    let elem = document.getElementById('photo');
    let left, width;
    left = elem.offsetLeft,
      width = elem.offsetWidth,

      elem.style.transform = `translateX(${left - width - 199 * 2 - 50}px)`;
    elem.style.transition = 'transform 1s ease-in-out';
  }

  const handleAddImg = () => {
    let elem = document.getElementById('photo');

    const img = document.createElement('img');
    img.src = 'Rectangle5160.png';
    img.alt = '';
    img.className = 'w-[190px] h-[179px] hover:animate-pop rounded-[28px]';

    elem.appendChild(img)

  }

  return (
    // main container 
    <div className='w-screen h-screen bg-[#191B1F] flex flex-row justify-evenly items-center' >
      {/* left container  */}
      <div className='h-[689px] w-[836px] rounded-[27px] ' >
      </div>
      {/* right conatiner */}
      <div className='bg-transparent flex flex-col justify-evenly items-center gap-16 ' >
        {/* 1st right */}
        <div className='w-[720px] h-[316px] bg-[#363C43] rounded-[18.89px] flex flex-col justify-evenly items-satrt px-5 '>
          <div className='flex flex-row justify-evenly items-start gap-8 relative -left-2 ' >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M13.3846 18C13.3846 18.2738 13.3034 18.5415 13.1513 18.7692C12.9991 18.9969 12.7829 19.1744 12.5299 19.2792C12.2769 19.384 11.9985 19.4114 11.7299 19.358C11.4613 19.3046 11.2146 19.1727 11.0209 18.9791C10.8273 18.7854 10.6954 18.5387 10.642 18.2701C10.5886 18.0015 10.616 17.7231 10.7208 17.4701C10.8256 17.2171 11.0031 17.0009 11.2308 16.8487C11.4585 16.6966 11.7262 16.6154 12 16.6154C12.3672 16.6154 12.7194 16.7613 12.9791 17.0209C13.2387 17.2806 13.3846 17.6328 13.3846 18ZM12 5.53846C9.45462 5.53846 7.38462 7.40192 7.38462 9.69231V10.1538C7.38462 10.3987 7.48187 10.6334 7.65498 10.8066C7.82809 10.9797 8.06288 11.0769 8.3077 11.0769C8.55251 11.0769 8.7873 10.9797 8.96041 10.8066C9.13352 10.6334 9.23077 10.3987 9.23077 10.1538V9.69231C9.23077 8.42308 10.4735 7.38461 12 7.38461C13.5265 7.38461 14.7692 8.42308 14.7692 9.69231C14.7692 10.9615 13.5265 12 12 12C11.7552 12 11.5204 12.0972 11.3473 12.2704C11.1742 12.4435 11.0769 12.6783 11.0769 12.9231V13.8462C11.0769 14.091 11.1742 14.3258 11.3473 14.4989C11.5204 14.672 11.7552 14.7692 12 14.7692C12.2448 14.7692 12.4796 14.672 12.6527 14.4989C12.8258 14.3258 12.9231 14.091 12.9231 13.8462V13.7631C15.0277 13.3765 16.6154 11.6977 16.6154 9.69231C16.6154 7.40192 14.5454 5.53846 12 5.53846ZM24 12C24 14.3734 23.2962 16.6934 21.9776 18.6668C20.6591 20.6402 18.7849 22.1783 16.5922 23.0865C14.3995 23.9948 11.9867 24.2324 9.65892 23.7694C7.33115 23.3064 5.19295 22.1635 3.51472 20.4853C1.83649 18.807 0.693605 16.6689 0.230582 14.3411C-0.232441 12.0133 0.00519941 9.60051 0.913451 7.4078C1.8217 5.21508 3.35977 3.34094 5.33316 2.02236C7.30655 0.703788 9.62663 0 12 0C15.1816 0.00335979 18.2319 1.26872 20.4816 3.51843C22.7313 5.76814 23.9966 8.81843 24 12ZM22.1538 12C22.1538 9.99176 21.5583 8.02861 20.4426 6.35882C19.3269 4.68903 17.7411 3.38759 15.8857 2.61907C14.0303 1.85055 11.9887 1.64947 10.0191 2.04126C8.04943 2.43305 6.24019 3.40011 4.82015 4.82015C3.40011 6.24019 2.43305 8.04943 2.04126 10.0191C1.64947 11.9887 1.85055 14.0303 2.61907 15.8857C3.38759 17.7411 4.68904 19.3269 6.35883 20.4426C8.02862 21.5583 9.99176 22.1538 12 22.1538C14.692 22.1508 17.2729 21.08 19.1765 19.1765C21.08 17.2729 22.1508 14.692 22.1538 12Z" fill="url(#paint0_linear_1_107)" />
              <defs>
                <linearGradient id="paint0_linear_1_107" x1="19.5" y1="27.5" x2="3.5" y2="2" gradientUnits="userSpaceOnUse">
                  <stop stop-color="#4A4E54" />
                  <stop offset="1" stop-color="#A3ADBA" />
                </linearGradient>
              </defs>
            </svg>
            <div className="bg-[#171717] w-[614px] h-[62px] flex flex-row justify-evenly items-center rounded-[23px] " >
              {/* Sliding background */}
              <div
                className="absolute opacity-70 top-0 h-[55px] bg-[#28292F] rounded-2xl z-0 transition-all ease-out duration-1000"
                style={{
                  left: `${indicatorStyle.left}px`,
                  width: `${indicatorStyle.width}px`,
                  transitionDelay: "0ms",
                }}
              ></div>
              <button
                id='abt'
                type="button"
                onClick={(e) => handleClick(e.target.id)}
                className={`w-[195px] h-[49px] text-[#969696] z-10 rounded-2xl ${active === "abt" ? "bg-[#28292F] transition-colors duration-900 shadow-sys text-white " :
                  "bg-gradient-to-r from-[#1a1a1a] to-[#1f1f1f] bg-[length:0%_100%] hover:bg-[length:100%_100%] transition-[background-size] duration-500 ease-out"}
             bg-no-repeat`}
              >
                About Me
              </button>

              <button
                id='exp'
                type="button"
                onClick={(e) => handleClick(e.target.id)}
                className={`w-[195px] h-[49px] text-[#969696] z-10  rounded-2xl ${active === "exp" ? " transition-colors duration-1000 ease-out shadow-sys text-white " :
                  "bg-gradient-to-r from-[#1a1a1a] to-[#1f1f1f] bg-[length:0%_100%] hover:bg-[length:100%_100%] transition-[background-size] duration-500 ease-out"}
             bg-no-repeat`}
              >
                Experiences
              </button>

              <button
                id='rec'
                type="button"
                onClick={(e) => handleClick(e.target.id)}
                className={`w-[195px] h-[49px] text-[#969696] z-10 rounded-2xl ${active === "rec" ? "bg-[#28292F] transition-colors duration-1000 shadow-sys text-white " :
                  "bg-gradient-to-r from-[#1a1a1a] to-[#1f1f1f] bg-[length:0%_100%] hover:bg-[length:100%_100%] transition-[background-size] duration-500 ease-out"}
             bg-no-repeat`}
              >
                Recommended
              </button>

            </div>
          </div>
          <p className='align-middle font-poppins text-[#969696] text-xl leading-7 h-[175px] w-[611px] ' >
            Hello! I’m Dave, your sales rep here from Salesforce. I’ve been working at this awesome company for 3 years now.

            I was born and raised in Albany, NY& have been living in Santa Carla for the past 10 years my wife Tiffany and my 4 year old twin daughters- Emma and Ella. Both of them are just starting school, so my calender is usually blocked between 9-10 AM. This is a...
          </p>
        </div>
        {/* 2nd right */}
        <div className='w-[720px] h-[316px] bg-[#363C43] rounded-[18.89px] '>
          <div className='flex flex-row justify-evenly items-center relative top-6 ' >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M13.3846 18C13.3846 18.2738 13.3034 18.5415 13.1513 18.7692C12.9991 18.9969 12.7829 19.1744 12.5299 19.2792C12.2769 19.384 11.9985 19.4114 11.7299 19.358C11.4613 19.3046 11.2146 19.1727 11.0209 18.9791C10.8273 18.7854 10.6954 18.5387 10.642 18.2701C10.5886 18.0015 10.616 17.7231 10.7208 17.4701C10.8256 17.2171 11.0031 17.0009 11.2308 16.8487C11.4585 16.6966 11.7262 16.6154 12 16.6154C12.3672 16.6154 12.7194 16.7613 12.9791 17.0209C13.2387 17.2806 13.3846 17.6328 13.3846 18ZM12 5.53846C9.45462 5.53846 7.38462 7.40192 7.38462 9.69231V10.1538C7.38462 10.3987 7.48187 10.6334 7.65498 10.8066C7.82809 10.9797 8.06288 11.0769 8.3077 11.0769C8.55251 11.0769 8.7873 10.9797 8.96041 10.8066C9.13352 10.6334 9.23077 10.3987 9.23077 10.1538V9.69231C9.23077 8.42308 10.4735 7.38461 12 7.38461C13.5265 7.38461 14.7692 8.42308 14.7692 9.69231C14.7692 10.9615 13.5265 12 12 12C11.7552 12 11.5204 12.0972 11.3473 12.2704C11.1742 12.4435 11.0769 12.6783 11.0769 12.9231V13.8462C11.0769 14.091 11.1742 14.3258 11.3473 14.4989C11.5204 14.672 11.7552 14.7692 12 14.7692C12.2448 14.7692 12.4796 14.672 12.6527 14.4989C12.8258 14.3258 12.9231 14.091 12.9231 13.8462V13.7631C15.0277 13.3765 16.6154 11.6977 16.6154 9.69231C16.6154 7.40192 14.5454 5.53846 12 5.53846ZM24 12C24 14.3734 23.2962 16.6934 21.9776 18.6668C20.6591 20.6402 18.7849 22.1783 16.5922 23.0865C14.3995 23.9948 11.9867 24.2324 9.65892 23.7694C7.33115 23.3064 5.19295 22.1635 3.51472 20.4853C1.83649 18.807 0.693605 16.6689 0.230582 14.3411C-0.232441 12.0133 0.00519941 9.60051 0.913451 7.4078C1.8217 5.21508 3.35977 3.34094 5.33316 2.02236C7.30655 0.703788 9.62663 0 12 0C15.1816 0.00335979 18.2319 1.26872 20.4816 3.51843C22.7313 5.76814 23.9966 8.81843 24 12ZM22.1538 12C22.1538 9.99176 21.5583 8.02861 20.4426 6.35882C19.3269 4.68903 17.7411 3.38759 15.8857 2.61907C14.0303 1.85055 11.9887 1.64947 10.0191 2.04126C8.04943 2.43305 6.24019 3.40011 4.82015 4.82015C3.40011 6.24019 2.43305 8.04943 2.04126 10.0191C1.64947 11.9887 1.85055 14.0303 2.61907 15.8857C3.38759 17.7411 4.68904 19.3269 6.35883 20.4426C8.02862 21.5583 9.99176 22.1538 12 22.1538C14.692 22.1508 17.2729 21.08 19.1765 19.1765C21.08 17.2729 22.1508 14.692 22.1538 12Z" fill="url(#paint0_linear_1_107)" />
              <defs>
                <linearGradient id="paint0_linear_1_107" x1="19.5" y1="27.5" x2="3.5" y2="2" gradientUnits="userSpaceOnUse">
                  <stop stop-color="#4A4E54" />
                  <stop offset="1" stop-color="#A3ADBA" />
                </linearGradient>
              </defs>
            </svg>
            <div className=" w-[90%] flex flex-row justify-between items-center " >
              <button className='bg-[#171717] text-white font-poppins w-[149px] h-[62px] rounded-[20px] font-medium text-lg ' >
                Gallery
              </button>
              <div className='flex flex-row justify-evenly items-center w-6/10 '>
                <button className='w-[131.32px] h-[46px] shadow-[5px_5px_5px_5px_rgba(0,0,0,0.15)] inset-shadow-sm inset-shadow-[#515052]  rounded-[104px] text-white font-poppins backdrop-blur-3xl flex flex-row justify-evenly items-center ' onClick={handleAddImg}  >
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4.03226 8.82056C4.03226 9.02108 4.11191 9.21338 4.2537 9.35517C4.39549 9.49696 4.58779 9.57661 4.78831 9.57661C4.98882 9.57661 5.18113 9.49696 5.32291 9.35517C5.4647 9.21338 5.54435 9.02108 5.54435 8.82056V5.54435H8.82056C9.02108 5.54435 9.21338 5.4647 9.35517 5.32291C9.49696 5.18113 9.57661 4.98882 9.57661 4.78831C9.57661 4.58779 9.49696 4.39549 9.35517 4.2537C9.21338 4.11191 9.02108 4.03226 8.82056 4.03226H5.54435V0.756048C5.54435 0.555532 5.4647 0.363228 5.32291 0.221441C5.18113 0.0796549 4.98882 0 4.78831 0C4.58779 0 4.39549 0.0796549 4.2537 0.221441C4.11191 0.363228 4.03226 0.555532 4.03226 0.756048V4.03226H0.756048C0.555532 4.03226 0.363228 4.11191 0.221441 4.2537C0.0796549 4.39549 0 4.58779 0 4.78831C0 4.98882 0.0796549 5.18113 0.221441 5.32291C0.363228 5.4647 0.555532 5.54435 0.756048 5.54435H4.03226V8.82056Z" fill="white" />
                  </svg>

                  ADD IMAGE
                </button>
                <button className='bg-[#303439] h-[45px] w-[45px] flex justify-center items-center rounded-[50%] shadow-[5px_5px_5px_5px_rgba(0,0,0,0.15)] ' onClick={handleImgSlideLeft} >
                  <svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 7.99999H15.1944" stroke="#6F787C" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
                    <path d="M8 15L1 8L8 1" stroke="#6F787C" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>

                </button>
                <button className='bg-[#303439] h-[45px] w-[45px] flex justify-center items-center rounded-[50%] shadow-[5px_5px_5px_5px_rgba(0,0,0,0.15)] ' onClick={handleImgSlideRight} >
                  <svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M15.1945 8.00001L1.00001 8.00001" stroke="#6F787C" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
                    <path d="M8.19446 1L15.1945 8L8.19446 15" stroke="#6F787C" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </button>

              </div>
            </div>
          </div>
          <div className='w-[720px] h-[300px] bg-[#363C43] rounded-[28px] flex flex-row justify-evenly align-bottom items-end-safe p-8 overflow-hidden '>
            <div id="photo" className='flex flex-row justify-evenly align-bottom items-end-safe gap-10 ' >
              <img src="Rectangle5160.png" alt="" className='w-[190px] h-[179px] hover:animate-pop rounded-[28px] ' />
              <img src="Rectangle5160.png" alt="" className='w-[190px] h-[179px] hover:animate-pop rounded-[28px] ' />
              <img src="Rectangle5160.png" alt="" className='w-[190px] h-[179px] hover:animate-pop rounded-[28px] ' />
              <img src="Rectangle5160.png" alt="" className='w-[190px] h-[179px] hover:animate-pop rounded-[28px] ' />
              <img src="Rectangle5160.png" alt="" className='w-[190px] h-[179px] hover:animate-pop rounded-[28px] ' />
              <img src="Rectangle5160.png" alt="" className='w-[190px] h-[179px] hover:animate-pop rounded-[28px] ' />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
