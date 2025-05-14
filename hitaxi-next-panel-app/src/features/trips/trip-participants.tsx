import { Card } from "@/components/ui/card";
import AvatarImg from "@/components/ui/avatar-img";
import Link from "next/link";

interface Props {
  driverName: string;
  driverId: string;
  driverProfileImgUrl: string | null;
  userName: string;
  userId: string;
  userProfileImgUrl: string | null;
}

export default function TripParticipants(props: Props) {
  const participants = [
    {
      name: props.driverName,
      role: "Driver",
      img: props.driverProfileImgUrl,
      id: props.driverId,
    },
    {
      name: props.userName,
      role: "Passenger",
      img: props.userProfileImgUrl,
      id: props.userId,
    },
  ];

  return (
    <Card className="p-4 md:p-5 shadow-sm border rounded-lg">
      <h2 className="text-xl font-bold mb-4 text-gray-800">
        Trip Participants
      </h2>
      <div className="flex flex-col md:flex-row md:justify-center md:items-center gap-20">
        {participants.map((p, i) => (
          <div key={i} className="flex items-center space-x-3">
            <AvatarImg
              src={p.img || "/svg/users/avatar.svg"}
              width={64}
              height={64}
              extraClasses="rounded-full shadow"
            />
            <div>
              <Link
                href={`/users/${p.id}`}
                className="text-md font-semibold text-gray-700"
              >
                {p.name !== " " ? p.name : "Unknown"}
              </Link>
              <p className="text-sm text-gray-500">{p.role}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
