"use client";

import React from "react";
import { useParams } from "next/navigation";

const UserChats = () => {
  const { id } = useParams();

  return <div>this is [ {id} ]&rsquo;s Chats</div>;
};

export default UserChats;
