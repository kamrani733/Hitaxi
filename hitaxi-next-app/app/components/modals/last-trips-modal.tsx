import { Button } from '@heroui/button';
import { Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, useDisclosure } from '@heroui/modal';
import React, { useCallback, useEffect } from 'react';
import { ArrowRight, SaveIcon } from '../svgs';
import LoadingHistory from '../common/loading/loading-history';
import useGetHistory from '@/app/core/services/hooks/trip/useGetHistory';
import QuestItem from '../items/quest-item';
import { QuestResponseType } from '@/app/core/types/quest.type';
import { useGetUser } from '@/app/core/services/hooks/profile/useUser';
import { useGetTripAddress } from '@/app/core/services/hooks/trip/useGetTripAddress';
import { useTranslation } from 'react-i18next';

type Props = {
  setFinalValueTo: (address: {
    address: {
      name: string;
      lat: string;
      lng: string;
      description: string;
      id: string;
      distance: number;
    };
  }) => void;
  setInputValueTo: (e: string) => void;
};

export default function LastTripModal({ setFinalValueTo, setInputValueTo }: Props) {
  const { t } = useTranslation('home');
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const { User, isLoading: isUserLoading } = useGetUser();
  const { History, isLoading } = useGetHistory(User.id, 1, 10, 5);
  //   const { mutate: GetFromAddress, isPending: isLoadingFromAddress, data: fromAddress } = useGetTripAddress();
  const { mutate: GetToAddress, isPending: isLoadingToAddress, data: toAddress } = useGetTripAddress();

  const handleClick = (value: { dropOffId: string; pickupId: string }) => {
    // GetFromAddress(value.pickupId);
    GetToAddress(value.dropOffId);
  };

  useEffect(() => {
    if (toAddress) {
      setFinalValueTo({
        address: {
          name: toAddress.addressName,
          description: toAddress.addressDetail,
          id: toAddress.id,
          lat: toAddress.lat,
          lng: toAddress.lng,
          distance: 0,
        },
      });
      setInputValueTo(toAddress.addressName);
      onOpenChange();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [toAddress, setFinalValueTo, setInputValueTo]);

  return (
    <>
      <div
        className="flex items-center justify-between cursor-pointer mt-1 hover:scale-[1.01] transition-all"
        onClick={onOpen}
      >
        <div className="flex ml-1 justify-start items-center gap-x-5">
          <SaveIcon />
          <h4>{t('Last Trips')}</h4>
        </div>
        <ArrowRight />
      </div>
      <Modal size="full" isOpen={isOpen} onOpenChange={onOpenChange}>
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">{t('Select a Trip')}</ModalHeader>
              <ModalBody className="overflow-scroll">
                <>
                  {isLoading ? (
                    <LoadingHistory />
                  ) : History && History.data.trips.length > 0 ? (
                    <>
                      {History.data.trips.map((item: QuestResponseType) => (
                        <QuestItem type="lastTrips" key={item.id} ItemObj={item} handleSelect={handleClick} />
                      ))}
                    </>
                  ) : (
                    <h2 className="text-center mt-10">{t('You Dont Have Any Trip Yet')}</h2>
                  )}
                </>
              </ModalBody>
              <ModalFooter className="flex justify-center">
                <Button color="danger" variant="light" className="w-full" onPress={onClose}>
                  {t('Close')}
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}
