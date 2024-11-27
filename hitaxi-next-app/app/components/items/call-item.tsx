// components/CallItem.js
import Image from 'next/image';

type Props = {
   name: string,
   date: string,
   type?: string,
   imageUrl: string
};

export default function CallItem({ 
    name, date, type, imageUrl 
} : Props) : JSX.Element {
    return (
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center space-x-4">
          <Image src={imageUrl} alt={name} width={50} height={50} className="rounded-full" />
          <div>
            <div className="font-bold">{name}</div>
            <div className="inline-block align-middle">
                   
            {type === 'Incoming' && (
                <Image src={'/svg/up-square-icon.svg'} alt="Incoming Call Icon" width={16} height={16} className='stroke-yellow-400 inline-block' />
            )}
            {type === 'Outgoing' && (
                <Image src={'/svg/down-square-icon.svg'} alt="Outgoing Call Icon" width={16} height={16} className='stroke-yellow-400 inline-block' />
            )}
            {type === 'Missed' && (
                <Image src={'/svg/close-square-icon.svg'} alt="Missed Call Icon" width={16} height={16} className='stroke-yellow-400 inline-block' />
            )}
                            
                <span className="ml-2 inline-block text-gray-400">{type} | {date}</span>
            </div>
          </div>
        </div>
        <div>
          {/* Call type icon */}
          <Image src="/svg/call-icon.svg" alt="Call Icon" width={30} height={30} className='stroke-yellow-400' />
        </div>
      </div>
    );
  }