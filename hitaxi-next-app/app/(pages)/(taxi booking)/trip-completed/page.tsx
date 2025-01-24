import YourReviewModal from '@/app/components/trip-completed/your-review-modal';
import Container from '@/app/components/trip-completed/container';
import CompletedIcon from '@/public/svg/trip/trip-completed.svg';

export default function page() {
  return (
    <div className="p-5">
      <div className="flex flex-col justify-center items-center mt-10 ">
        <CompletedIcon />
        <h1 className="text-center mt-10 text-primary text-[32px] font-bold max-w-[380px] items-center leading-[40px]">
          You have arrived at your destination!
        </h1>
        <span className="mt-5 text-[22px] font-[400]">See you on the next trip :)</span>
      </div>

      <Container />
    </div>
  );
}
