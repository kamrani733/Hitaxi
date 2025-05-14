import { EditSavedAddressDetails } from "./edit-saved-address-details";

export default function EditSavedAddressPage({
  params,
}: {
  params: { addressId: string };
}) {
  return <EditSavedAddressDetails addressId={params.addressId} />;
} 