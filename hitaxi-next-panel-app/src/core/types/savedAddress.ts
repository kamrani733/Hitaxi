
export interface SavedAddressBase {
  id?: string;
  addressName: string;
  addressDetail: string;
  lat: string;
  lng: string;
  placeId: string;
}


export interface SavedAddress extends Required<SavedAddressBase> {}


export type CreateSavedAddressData = Omit<SavedAddressBase, 'id'>;


export type UpdateSavedAddressData = Partial<Omit<SavedAddressBase, 'id'>>;


export type SavedAddressFormData = CreateSavedAddressData;


export type EditSavedAddressParams = {
  id: string;
  data: UpdateSavedAddressData;
};


export type MutationCallbacks = {
  onSuccess?: (result: any) => void;
  onError?: (error: Error) => void;
}; 