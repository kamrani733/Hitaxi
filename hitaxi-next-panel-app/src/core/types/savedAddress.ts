export interface SavedAddress {
  id: string;
  addressName: string;
  addressDetail: string;
  lat: string;
  lng: string;
  placeId: string;
}

export type CreateSavedAddressData = {
  addressName: string;
  addressDetail: string;
  lat: string;
  lng: string;
  placeId: string;
};

export type UpdateSavedAddressData = {
  addressName?: string;
  addressDetail?: string;
  lat?: string;
  lng?: string;
  placeId?: string;
};

export type SavedAddressFormData = CreateSavedAddressData;

export type EditSavedAddressParams = {
  id: string;
  data: UpdateSavedAddressData;
};

export type MutationCallbacks = {
  onSuccess?: (result: any) => void;
  onError?: (error: Error) => void;
}; 