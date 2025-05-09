"use client";

import React from "react";
import { useParams } from "next/navigation";

const UserTrips = () => {
  const { id } = useParams();

  return <div>this is [ {id} ]&rsquo;s Trips</div>;
};

export default UserTrips;
