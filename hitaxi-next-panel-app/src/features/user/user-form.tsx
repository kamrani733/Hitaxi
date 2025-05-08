"use client";
import { Card } from "@/components/ui/card";
import { Form, FormItem, FormLabel } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import AvatarImg from "@/components/ui/avatar-img";
import { useForm } from "react-hook-form";
import useGetUser from "@/core/services/hook/user/useGetUser";
import { useParams } from "next/navigation";
import { SquarePen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { ImageUpload } from "./image-upload";
import LoadingSkeleton from "./loading-skeleton";

export default function UserForm() {
  const { id } = useParams();
  const form = useForm();
  const { user: fetchedUser, isLoading } = useGetUser({ userId: id as string });
  const user = Array.isArray(fetchedUser) ? fetchedUser[0] : fetchedUser;
  const [isEditImageModalOpen, setIsEditImageModalOpen] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  if (isLoading) return <LoadingSkeleton />;

  if (!user)
    return (
      <div className="text-center mt-40 m-auto text-[30px] text-red-600">
        User Not Found ) :
      </div>
    );

  const role = user.isCustomerService
    ? "Customer Service"
    : user.isDriver
    ? "Driver"
    : "Client";

  return (
    <div className="container mx-auto p-6">
      <Card className="max-w-5xl mx-auto shadow-xl rounded-2xl">
        <div className="flex flex-col md:flex-row gap-8 p-8">
          {/* Left - Avatar & Summary */}
          <div className="md:w-1/3 flex relative flex-col items-center text-center">
            <AvatarImg
              src={
                preview
                  ? preview
                  : user.profileImageUrl || "/svg/users/avatar.svg"
              }
              width={160}
              height={160}
              extraClasses="mb-4 shadow-lg"
            />

            <Button
              onClick={() => {
                setIsEditImageModalOpen(true);
              }}
              className="mt-2 mb-5"
            >
              Edit Image <SquarePen />
            </Button>

            <ImageUpload
              open={isEditImageModalOpen}
              setOpen={setIsEditImageModalOpen}
              setPreview={setPreview}
            />

            {/* <SquarePen className="absolute top-[150px] right-[80px]" /> */}
            <h2 className="text-2xl font-semibold">{user.fullName}</h2>
            <span className="mt-1 px-3 py-1 text-xs bg-gray-100 rounded-full text-muted-foreground">
              {role}
            </span>
          </div>

          {/* Right - Form */}
          <div className="md:w-2/3">
            <Form {...form}>
              <div className="space-y-6">
                {/* Section: Basic Info */}
                <Card className="p-4 shadow-sm">
                  <h3 className="text-lg font-semibold mb-4">
                    Basic Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormItem>
                      <FormLabel>Username</FormLabel>
                      <Input value={user.userName} readOnly />
                    </FormItem>
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <Input value={user.fullName} readOnly />
                    </FormItem>
                    <FormItem>
                      <FormLabel>Date of Birth</FormLabel>
                      <Input
                        value={
                          user.dateOfBirth
                            ? new Date(user.dateOfBirth).toLocaleDateString()
                            : "N/A"
                        }
                        readOnly
                      />
                    </FormItem>
                    <FormItem>
                      <FormLabel>Gender</FormLabel>
                      <Input value={user.gender} readOnly />
                    </FormItem>
                  </div>
                </Card>

                {/* Section: Contact Info */}
                <Card className="p-4 shadow-sm">
                  <h3 className="text-lg font-semibold mb-4">
                    Contact Details
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <Input value={user.email} readOnly />
                    </FormItem>
                    <FormItem>
                      <FormLabel>Phone Number</FormLabel>
                      <Input value={user.phoneNumber} readOnly />
                    </FormItem>
                    <FormItem>
                      <FormLabel>Country</FormLabel>
                      <Input value={user.country} readOnly />
                    </FormItem>
                    <FormItem>
                      <FormLabel>Language</FormLabel>
                      <Input value={user.language} readOnly />
                    </FormItem>
                  </div>
                </Card>

                {/* Section: System Info */}
                <Card className="p-4 shadow-sm">
                  <h3 className="text-lg font-semibold mb-4">
                    System Preferences
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormItem>
                      <FormLabel>User ID</FormLabel>
                      <Input value={user.id} readOnly />
                    </FormItem>
                    <FormItem>
                      <FormLabel>Dark Mode</FormLabel>
                      <Input
                        value={user.isDarkModeOn ? "Enabled" : "Disabled"}
                        readOnly
                      />
                    </FormItem>
                    <FormItem>
                      <FormLabel>Remember Me</FormLabel>
                      <Input
                        value={user.rememberMe ? "Enabled" : "Disabled"}
                        readOnly
                      />
                    </FormItem>
                  </div>
                </Card>
              </div>
            </Form>
          </div>
        </div>
      </Card>
    </div>
  );
}
