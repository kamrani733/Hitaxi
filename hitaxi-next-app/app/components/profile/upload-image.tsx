'use client';

import { ModalBody, ModalContent, ModalHeader, Modal } from '@heroui/modal';
import Image from 'next/image';
import { useState, useEffect, FormEvent } from 'react';
import toast from 'react-hot-toast';
import { useUploadProfile } from '@/app/core/services/hooks/profile/useUploadProfile';
import { useUploadVehicle } from '@/app/core/services/hooks/vehicle/useUploadVehicle';
import { useTranslation } from 'react-i18next';

export default function ImageUploader({
  type,
  setPreview,
  isOpen,
  onOpenChange,
  vehicleId,
}: {
  type: 'UploadProfileImage' | 'UploadVehicleImage';
  vehicleId?: string;
  preview: string | null;
  setPreview: (preview: string) => void;
  isOpen: boolean;
  onOpenChange: () => void;
  onOpen: () => void;
}) {
  const [file, setFile] = useState<File | null>(null);
  const [FirstPreview, setFirstPreview] = useState<string | null>(null);
  const { mutate: UploadProfile } = useUploadProfile();
  const { mutate: UplaodVehicle } = useUploadVehicle();
  const { t } = useTranslation('profile');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      const previewUrl = URL.createObjectURL(selectedFile);
      setFirstPreview(previewUrl);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (file) {
      FirstPreview && setPreview(FirstPreview);

      const formData = new FormData();
      formData.append('file', file);

      if (type === 'UploadProfileImage') {
        UploadProfile(formData);
      }
      if (type === 'UploadVehicleImage' && vehicleId) {
        UplaodVehicle({ formData: formData, id: vehicleId });
      }

      onOpenChange();
    }
  };

  useEffect(() => {
    return () => {
      if (FirstPreview) {
        URL.revokeObjectURL(FirstPreview);
      }
    };
  }, [FirstPreview]);

  return (
    <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
      <ModalContent>
        <ModalContent>
          <ModalHeader className="flex flex-col gap-1">{t('Edit Image')}</ModalHeader>
          <ModalBody>
            <div className="max-w-md mx-auto p-6 bg-transparent">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex flex-col justify-between items-center gap-4">
                  <label className="w-full">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="w-full text-sm text-white
                file:mr-4 file:py-2 file:px-4
                file:rounded-full file:border-0
                file:text-sm file:font-semibold
                file:bg-primary file:text-black
                file:hover:bg-primary/80 file:cursor-pointer    
                "
                    />
                  </label>

                  {FirstPreview && (
                    <div className="relative w-full max-w-xs">
                      <Image
                        src={FirstPreview}
                        width={100}
                        height={100}
                        alt={t('Preview')}
                        className="w-full h-auto rounded-lg object-cover"
                      />
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={!file}
                    className="px-6 py-2 bg-primary text-black rounded-full
               disabled:bg-gray-400 
              disabled:cursor-not-allowed transition-colors"
                  >
                    {t('Upload')}
                  </button>
                </div>
              </form>
            </div>
          </ModalBody>
        </ModalContent>
      </ModalContent>
    </Modal>
  );
}
