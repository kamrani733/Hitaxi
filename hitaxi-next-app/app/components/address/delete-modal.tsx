import { DeleteAddress } from '@/app/core/services/api/delete-address';
import { useDeleteAddress } from '@/app/hooks/useDeleteAddress';
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
} from '@nextui-org/react';
import toast from 'react-hot-toast';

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
    <>
      <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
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
                <Button color="danger" variant="light" onPress={onClose}>
                  No
                </Button>
                <Button onPress={() => DeleteHandler(onClose)}>Yes</Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}
