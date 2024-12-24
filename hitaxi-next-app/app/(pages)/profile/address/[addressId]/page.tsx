import React from 'react';

interface PageParams {
  addressId: string;
}

export default function Page({ params }: { params: PageParams }) {
  return <div>id is {params.addressId}</div>;
}
