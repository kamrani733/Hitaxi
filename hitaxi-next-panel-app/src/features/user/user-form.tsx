"use client";

import { Card } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { CalendarIcon, Pencil } from "lucide-react";
import AvatarImg from "@/components/ui/avatar-img";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import useGetUser from "@/core/services/hook/user/useGetUser";
import { useParams } from "next/navigation";
import { SquarePen } from "lucide-react";
import { useState, useEffect } from "react";
import { ImageUpload } from "./image-upload";
import LoadingSkeleton from "./loading-skeleton";
import { useEditProfile } from "@/core/services/hook/user/useEditProfile";
import DriverCard from "./driver-card";

const formSchema = z.object({
  userName: z.string().min(2, "Username must be at least 2 characters"),
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  dateOfBirth: z.string().optional(),
  gender: z.string().optional(),
  email: z.string().email("Invalid email address").optional(),
  phoneNumber: z.string().optional(),
  country: z.string().optional(),
  language: z.string().optional(),
  isDarkModeOn: z.boolean().optional(),
  rememberMe: z.boolean().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function UserForm() {
  const { id } = useParams();
  const { user: fetchedUser, isLoading } = useGetUser({ userId: id as string });
  const user = Array.isArray(fetchedUser) ? fetchedUser[0] : fetchedUser;
  const [isEditImageModalOpen, setIsEditImageModalOpen] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [isEmailEditable, setIsEmailEditable] = useState(false);
  const [isPhoneEditable, setIsPhoneEditable] = useState(false);
  const { mutate: EditProfile, isPending } = useEditProfile();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      userName: "",
      fullName: "",
      dateOfBirth: undefined,
      gender: "",
      email: "",
      phoneNumber: "",
      country: "",
      language: "",
      isDarkModeOn: false,
      rememberMe: false,
    },
  });

  useEffect(() => {
    if (user) {
      form.reset({
        userName: user.userName || "",
        fullName: user.fullName || "",
        dateOfBirth: user.dateOfBirth || undefined,
        gender: user.gender || "",
        email: user.email || "",
        phoneNumber: user.phoneNumber || "",
        country: user.country || "",
        language: user.language || "",
        isDarkModeOn: user.isDarkModeOn || false,
        rememberMe: user.rememberMe || false,
      });
    }
  }, [user, form]);

  const onSubmit = (data: FormValues) => {
    console.log(data);
    if (data.email && data.dateOfBirth)
      EditProfile({
        email: data.email,
        id: user.id,
        dateOfBirth: data.dateOfBirth,
        phoneNumber: data.phoneNumber,
      });
    setIsEmailEditable(false);
    setIsPhoneEditable(false);
  };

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
    <Card className="shadow-xl rounded-2xl">
      <div className="flex flex-col md:flex-row gap-8 p-8">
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
            onClick={() => setIsEditImageModalOpen(true)}
            className="mt-2 mb-5"
          >
            Edit Image <SquarePen />
          </Button>
          <ImageUpload
            open={isEditImageModalOpen}
            setOpen={setIsEditImageModalOpen}
            setPreview={setPreview}
            id={user.id}
          />
          <h2 className="text-2xl font-semibold">{user.fullName}</h2>
          <span className="mt-1 px-3 py-1 text-xs bg-gray-100 rounded-full text-muted-foreground">
            {role}
          </span>

          {user.isDriver && <DriverCard />}
        </div>

        {/* Right - Form */}
        <div className="md:w-2/3">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {/* Section: Basic Info */}
              <Card className="p-4 shadow-sm">
                <h3 className="text-lg font-semibold mb-4">
                  Basic Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="userName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Username</FormLabel>
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="fullName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="dateOfBirth"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          <div className="flex items-center gap-2">
                            <h1>Date of Birth</h1>
                            <Pencil className="h-4 w-4 opacity-50" />
                          </div>
                        </FormLabel>
                        <FormControl>
                          <div className="flex items-center gap-2">
                            <Popover>
                              <PopoverTrigger asChild>
                                <Button
                                  variant="outline"
                                  className={cn(
                                    "w-full pl-3 text-left font-normal",
                                    !field.value && "text-muted-foreground"
                                  )}
                                >
                                  {field.value ? (
                                    format(new Date(field.value), "PPP")
                                  ) : (
                                    <span>Pick a date</span>
                                  )}
                                  <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                </Button>
                              </PopoverTrigger>
                              <PopoverContent
                                className="w-auto p-0"
                                align="start"
                              >
                                <Calendar
                                  mode="single"
                                  selected={
                                    field.value
                                      ? new Date(field.value)
                                      : undefined
                                  }
                                  onSelect={(date) =>
                                    field.onChange(
                                      date
                                        ? format(date, "yyyy-MM-dd'T'00:00:00")
                                        : ""
                                    )
                                  }
                                  disabled={(date) =>
                                    date > new Date() ||
                                    date < new Date("1900-01-01")
                                  }
                                  initialFocus
                                />
                              </PopoverContent>
                            </Popover>
                            <Pencil className="h-4 w-4 opacity-50" />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="gender"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Gender</FormLabel>
                        <FormControl>
                          <Input {...field} readOnly />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </Card>

              {/* Section: Contact Info */}
              <Card className="p-4 shadow-sm">
                <h3 className="text-lg font-semibold mb-4">Contact Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <div className="flex items-center gap-2">
                            <Input
                              {...field}
                              readOnly={!isEmailEditable}
                              className={cn(
                                isEmailEditable ? "border-blue-500" : ""
                              )}
                            />
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              onClick={() =>
                                setIsEmailEditable(!isEmailEditable)
                              }
                            >
                              <Pencil className="h-4 w-4" />
                            </Button>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phoneNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number</FormLabel>
                        <FormControl>
                          <div className="flex items-center gap-2">
                            <Input
                              {...field}
                              readOnly={!isPhoneEditable}
                              className={cn(
                                isPhoneEditable ? "border-blue-500" : ""
                              )}
                            />
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              onClick={() =>
                                setIsPhoneEditable(!isPhoneEditable)
                              }
                            >
                              <Pencil className="h-4 w-4" />
                            </Button>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="country"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Country</FormLabel>
                        <FormControl>
                          <Input {...field} readOnly />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="language"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Language</FormLabel>
                        <FormControl>
                          <Input {...field} readOnly />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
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
                  <div className="flex justify-center items-center space-x-4">
                    <FormField
                      control={form.control}
                      name="isDarkModeOn"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-center space-x-3 space-y-0">
                          <FormLabel>Dark Mode</FormLabel>
                          <FormControl>
                            <Checkbox checked={field.value} disabled />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="rememberMe"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-center space-x-3 space-y-0">
                          <FormLabel>Remember Me</FormLabel>
                          <FormControl>
                            <Checkbox checked={field.value} disabled />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
              </Card>

              <Button type="submit" disabled={isPending} className="w-full">
                Submit
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </Card>
  );
}
