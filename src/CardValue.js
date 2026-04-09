import React from 'react'

const CardValue = () => {
  return (
    <div className='CardValueDiv'>
     <div className="CardValueContent relative">
    <div className="TopHeading text-center pt-[4em]">
    <h4 className="text-[#5E6282]"> CATEGORY </h4> 
    <h1 className="text-[#14183E] text-[40px] font-[math]"> We Offer Best Services </h1>
     </div>
   
   
{/* card-Content */}

<div className='CardContent pt-[2em] pb-[4em]'>
<div className='cardInfo flex gap-[20px] items-center justify-center'>

<div className="card w-[22%] text-center h-[270px] grid cursor-pointer pb-[2em]">
<div className="CardImg flex justify-center p-2 items-center">
 <img src="/img1.png" alt='img1' loading='lazy' className="w-[auto] h-[60px]"/>   
</div>
<div className="cardDetails max-h-[45px]">
<h4 className="text-[22px] font-[600] pb-[12px]"> Calculated Weather  </h4>
<p className='text-[16px] max-w-[200px] m-[auto] p-[0px_15px]'> Built Wicket longer admire do barton vanity itself do in it. </p>
</div>
</div> 

<div className="plane card w-[22%] text-center h-[270px] grid cursor-pointer pb-[2em]">
<div className="CardImg flex justify-center p-2 items-center relative">
 <img src="/plane.png" alt='img1' loading='lazy' className="p1-img w-[auto] h-[117px]"/>
 <img src="/planeBack.png" alt="planeImg" loading='lazy' className="p2-img absolute top-[48px] z-[-1] w-[30px] h-[30px] left-[101px]"/>   
</div>
<div className="cardDetails min-h-[133px]">
<h4 className="text-[22px] font-[600] pb-[12px]"> Best Flights  </h4>
<p className='text-[16px] max-w-[200px] m-[auto] p-[0px_15px]'> Engrossed listening. Park gate sell they west hard for the. </p>
</div>
{/* bottom_card-img- Rect-angle */}

{/* <img src="/Rectangle.png" alt="img" loading="lazy" /> */}

</div> 

<div className="card w-[22%] text-center h-[270px] grid cursor-pointer pb-[2em]">
<div className="CardImg flex justify-center p-2 items-center">
 <img src="/mike.png" alt='img1' loading='lazy' className="w-[auto] h-[60px]"/>   
</div>
<div className="cardDetails max-h-[45px]">
<h4 className="text-[22px] font-[600] pb-[12px]"> Local Events  </h4>
<p className='text-[16px] p-[0px_15px] max-w-[200px] m-[auto]'> Barton vanity itself do in it. Preferd to men it engrossed listening. </p>
</div>
</div> 

<div className="card w-[22%] text-center h-[270px] grid cursor-pointer pb-[2em]"> 
<div className="CardImg flex justify-center p-2 items-center">
 <img src="/setting.png" alt='img1' loading='lazy' className="w-[auto] h-[60px]"/>   
</div>
<div className="cardDetails max-h-[45px]">
<h4 className="text-[22px] font-[600] pb-[12px]"> Customization  </h4>
<p className='text-[16px] p-[0px_15px] max-w-[200px] m-[auto]'> We deliver outsourced
aviation services for
military customers </p>
</div>
</div> 

</div>   
</div>


<img src="/GroupStar.png" alt="img" loading='lazy' className="absolute top-[60px] right-[0] w-[auto] h-[133px]"/>


        </div>   
    </div>
  )
}

export default CardValue