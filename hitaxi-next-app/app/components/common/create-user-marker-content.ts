// utils/createUserMarkerContent.ts

export const createUserMarkerContent = (profileImageUrl?: string): HTMLDivElement => {
  const markerContent = document.createElement('div');
  markerContent.classList.add(
    'flex',
    'justify-center',
    'items-center',
    'border-opacity-25',
    'border-[6px]',
    'border-yellow-200',
    'rounded-full'
  );

  const innerContent = document.createElement('span');
  innerContent.classList.add('flex', 'justify-center', 'items-center', 'p-[3px]', 'bg-primary', 'rounded-full');

  const image = document.createElement('img');
  image.src = profileImageUrl || '/svg/user-location-icon.svg';
  image.alt = 'User Location';
  image.classList.add('w-[20px]', 'h-[20px]', 'object-cover', 'rounded-full');

  innerContent.appendChild(image);
  markerContent.appendChild(innerContent);

  return markerContent;
};
