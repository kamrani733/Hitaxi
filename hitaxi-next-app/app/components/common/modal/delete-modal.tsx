'use client';
import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter } from "@heroui/react";
import { useTranslation } from 'react-i18next';

type DeleteModalProps = {
  isOpen: boolean;
  onOpenChange: () => void;
  Title: string;
  DeleteHandler: (a: any) => void;
};

export default function DeleteModal({ isOpen, onOpenChange, Title, DeleteHandler }: DeleteModalProps) {
  const { t } = useTranslation('home');
  
  return (
    <Modal aria-labelledby="modal-title" isOpen={isOpen} onOpenChange={onOpenChange}>
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader className="flex flex-col gap-1">{t('Warning')}</ModalHeader>
            <ModalBody>
              <p className="text-left">
                {t('Are you sure you want to delete')} <span className="text-red-500">{Title}</span> ?
              </p>
            </ModalBody>
            <ModalFooter>
              <button
                className="border px-4 py-1 rounded-[20px] hover:scale-105 transition-all"
                color="danger"
                onClick={onClose}
              >
                {t('No')}
              </button>
              <button
                className="border px-4 py-1 rounded-[20px] hover:scale-105 transition-all text-red-500 border-red-500 "
                onClick={() => DeleteHandler(onClose)}
              >
                {t('Yes')}
              </button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}
