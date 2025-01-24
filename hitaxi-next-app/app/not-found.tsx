import Image from 'next/image';
import Link from 'next/link';
import NotFoundImg from '@/public/svg/notfound.svg';

export default function NotFound() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <div className="flex  items-center justify-center">
          <NotFoundImg  className=" w-[400px] h-[300px]" />
        </div>

        <h1 className="mt-6 text-9xl font-bold dark:text-white">404</h1>
        <p className="mt-2 text-2xl dark:text-white font-semibold mb-10">
          Oops, you&#39;ve found a dead link.
        </p>
        <p className="mt-2 px-10 mb-20 text-lg font-light dark:text-white">
          Sorry, the page you were looking for doesn’t exist.
          <br />
          Try going to
          <span className="underline mx-1">
            <a href="https://hitaxi.cab/" target="_blank" rel="noopener noreferrer">
              Hitaxi.cab
            </a>
          </span>
        </p>
        <Link href="/" className="mt-18 primary-btn">
          Go To The Home Page
        </Link>
      </div>
    </div>
  );
}