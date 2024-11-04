import ImageSection from '@/app/components/profile/ImageSection';

export default function page() {
  return (
    <div className="flex flex-col gap-[20px]">
      <ImageSection
        fullName="Andrew Ainsley"
        phoneNumber="+1 111 467 378 399"
        imageAddress="/img/profile-image.png"
      />
      <span className="w-full h-0 border border-[#35383F] block rounded-full"></span>
    </div>
  );
}
