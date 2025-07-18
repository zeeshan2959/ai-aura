import { List } from "../common/list"

export const CandidateOwnership = () => {
     const features = [
        'Free/Split',
        'Credit Economy',
        'Reciprocal Access',
        'Insights Only',
    ];
  return (
    <div className="max-w-7xl mx-auto px-6">
        <div className="bg-[#53B9D4] pt-[35px] px-6 md:px-10 pb-[70px] rounded-[40px]">
            <p className="text-center font-oxanium text-3xl sm:text-6xl leading-[50px] sm:leading-[80px] xl:text-[64px] xl:leading-[130px] font-medium text-[#001115]">Expand Your Talent Reach Without Losing Candidate Ownership</p>
            <List features={features} classes={`list-disc list-inside marker:text-[#001115] font-lato font-light text-xl lg:text-2xl flex sm:justify-center gap-4 md:gap-10 xl:gap-20 mt-[70px] flex-wrap`}/>
        </div>
    </div>
  )
}
