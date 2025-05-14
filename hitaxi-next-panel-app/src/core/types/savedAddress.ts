// Base type with all possible fields
export interface SavedAddressBase {
  id?: string;
  addressName: string;
  addressDetail: string;
  lat: string;
  lng: string;
  placeId: string;
}

// Complete saved address with all required fields
export interface SavedAddress extends Required<SavedAddressBase> {}

// Type for creating a new address (all fields required except id)
export type CreateSavedAddressData = Omit<SavedAddressBase, 'id'>;

// Type for updating an address (all fields optional except id)
export type UpdateSavedAddressData = Partial<Omit<SavedAddressBase, 'id'>>;

// Type for form data (same as create)
export type SavedAddressFormData = CreateSavedAddressData;

// Type for edit operation
export type EditSavedAddressParams = {
  id: string;
  data: UpdateSavedAddressData;
};

// Type for mutation callbacks
export type MutationCallbacks = {
  onSuccess?: (result: any) => void;
  onError?: (error: Error) => void;
}; 