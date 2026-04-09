// import Image from "next/image";

// import rightImg from "/Decore.png"

import CardValue from "@/CardValue";
import { IoIosPlay } from "react-icons/io";





export default function Home() {
  return (
    <div className="heroSection relative max-w-[1200px] m-[auto] p-[30px] pt-[0]">
      <div className="RightSideImg absolute top-[-100px] right-[0] z-[-1]">
      <img src="/Decore.png" alt="img" className="w-[auto] h-[660px]" />
      </div>

     <div className="heroSectionContent">
      <div className="heroSectionInfo flex items-center">
       <div className="heroLeft w-[30%]"> 
       <div className="heriLeftContect mt-[-4em]">

       <div className="subtext text-[17px] pb-[1.2em] font-[600] text-[#DF6951]">
         <h4> Best Destinations around the world  </h4>
       </div>

       <div className="MainHeading">
      <h1 className="text-[51px] leading-[55px] font-bold font-[math]">
<span className="relative flex">
Travel, 
  enjoy
  <img src="/aLine.png" alt="lineImg" className="absolute bottom-[3px] right-[-28px] w-[226px] z-[-1]"/>
  </span> 
   and live a new and full life 
        </h1>
       </div>

       <div className="BottomText text-[14px] pt-[1.2em] font-[500] text-[#5E6282]">
        Built Wicket longer admire do barton vanity itself do in it. Preferred to sportsmen it engrossed listening. Park gate sell they west hard for the.
       </div>

       <div className="buttonGroup flex items-center gap-[17px] pt-[2em]">
       <button className="findButton pt-[10px] pb-[10px] pl-[20px] pr-[20px] rounded-[4px] text-[#fff] bg-orange-500 cursor-pointer"> Find out more  </button>
         <div className="playDemoDiv flex items-center gap-[15px]">
          <button className="w-[40px] h-[40px] bg-red-500 grid items-center cursor-pointer rounded-[50%] justify-center"> <IoIosPlay className="text-[23px] text-[#fff]" /> </button> <span className="text-[#333] font-[400]"> Play Demo </span>
          </div>
        </div>



       </div>
       </div>

       <div className="heroRight">
         <div className="HeroRightContent">
        <img src="/girl.png" alt="girlImg" />
         </div>
        </div>

        </div>     
      </div>

{/* Card Value */}

<CardValue/>
    


    </div>
  );
}
