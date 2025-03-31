'use client';
import { useRouter } from 'next/navigation';
import { removeItem } from './storage.service';
import toast from 'react-hot-toast';

function LogOut() {
  // Clear the token and isDriver from localStorage and redirecting to login
  removeItem('token');
  removeItem('isDriver');
  sessionStorage.setItem('dismissedEmailBanner', 'false');
  toast.success('LogOut successfully');
}

export default LogOut;
