import { SavedAddressDetails } from "./saved-address-details";

export default function SavedAddressPage({
  params,
}: {
  params: { addressId: string };
}) {
  return <SavedAddressDetails addressId={params.addressId} />;
} 