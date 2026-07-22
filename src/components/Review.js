const Review=(props)=>
{
  return(
    <>
    <div className="review shrink-0 px-4">
      <div className="each-rev cursor-pointer transition-all duration-500 ease-out hover:shadow-[0_0_30px_rgba(217,70,239,0.6)] hover:border-yellow-400 hover:-translate-y-2 hover:scale-102 bg-black/40  border-yellow-600/40 rounded-xl p-3 border-4 w-130">
      <img src={props.image} alt={props.name} className="w-37.5 h-37.5 rounded-full object-cover  shadow-[0_0_40px_rgba(217,70,239,0.8)]"/>
      <h1 className="text-amber-300">{props.name}</h1>
      <div className="text-[rgba(245,230,168,0.92)]">
      <h2>Ratings:{props.ratings}</h2>
      <h2>Favourite Club--{props.club}</h2>
      <p className="italic text-2xl">{props.review}</p>
      </div>
      </div>
    </div>
    </>
  )
}

export default Review;