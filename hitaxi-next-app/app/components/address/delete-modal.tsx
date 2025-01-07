'use client';

import { useDeleteAddress } from '@/app/hooks/useDeleteAddress';
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
} from '@nextui-org/react';

type DeleteModalProps = {
  isOpen: boolean;
  onOpenChange: () => void;
  Id: string;
  Title: string;
};

export default function DeleteModal({
  isOpen,
  onOpenChange,
  Id,
  Title,
}: DeleteModalProps) {
  const { mutate, isPending } = useDeleteAddress();
  function DeleteHandler(onClose: () => void) {
    mutate({ AddressId: Id });
    isPending === false && onClose();
  }
  return (
    <Modal
      aria-labelledby="modal-title"
      isOpen={isOpen}
      onOpenChange={onOpenChange}
    >
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader className="flex flex-col gap-1">Warning</ModalHeader>
            <ModalBody>
              <p className="text-left">
                Are you sure you want to delete{' '}
                <span className="text-red-500">{Title}</span> ?
              </p>
            </ModalBody>
            <ModalFooter>
              <button
                className="border px-4 py-1 rounded-[20px] hover:scale-105 transition-all"
                color="danger"
                onClick={onClose}
              >
                No
              </button>
              <button
                className="border px-4 py-1 rounded-[20px] hover:scale-105 transition-all text-red-500 border-red-500 "
                onClick={() => DeleteHandler(onClose)}
              >
                Yes
              </button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}
