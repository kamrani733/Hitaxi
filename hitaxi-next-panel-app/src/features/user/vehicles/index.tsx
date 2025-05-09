"use client";

import React from "react";
import { useParams } from "next/navigation";

const UserVehicles = () => {
  const { id } = useParams();

  return <div>this is [ {id} ]&rsquo;s Vehicles</div>;
};

export default UserVehicles;
