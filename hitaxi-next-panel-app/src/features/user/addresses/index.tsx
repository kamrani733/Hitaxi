"use client";

import React from "react";
import { useParams } from "next/navigation";

const UserAddresses = () => {
  const { id } = useParams();

  return <div>this is [ {id} ]&rsquo;s Addresses</div>;
};

export default UserAddresses;
