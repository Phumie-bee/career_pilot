"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { authClient, signUp } from "@/lib/auth/auth-client";
import { useRouter } from "next/navigation";
import { useState } from "react";

const signUpSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export default function SignUp() {
  const router = useRouter();
  const [serverError, setServerError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const form = useForm({
    resolver: zodResolver(signUpSchema),
  });
  const onSubmit = async (data: z.infer<typeof signUpSchema>) => {
    setServerError("");
    setSuccessMessage("");
    try {
      const result = await signUp.email({
        name: data.name,
        email: data.email,
        password: data.password,
      });

      if (result.error) {
        console.error("Sign-up error:", result.error);
        setServerError(
          result.error.message || "Sign-up failed. Please try again.",
        );
      } else {
        console.log("Sign-up successful:", result.data);
        form.reset();
        setSuccessMessage(
          "Account created successfully! Redirecting to sign in...",
        );
        setTimeout(() => router.push("/sign-in"), 2000);
      }
    } catch (error) {
      console.error("Unexpected error:", error);
      setServerError("Something went wrong. Please try again.");
    }
  };
  return (
    <div className="flex min-h-[calc(100vh-4rem)] justify-center items-center bg-white ">
      <Card className=" w-full  max-w-md border-gray-200 shadow-lg">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold text-black">
            Sign Up
          </CardTitle>
          <CardDescription className="text-gray-600">
            Create an account to start tracking your job applications.
          </CardDescription>
        </CardHeader>
        <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className=" space-y-4">
            {serverError && (
              <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-md p-3">
                {serverError}
              </p>
            )}
            {successMessage && (
              <p className="text-sm text-green-600 bg-green-50 border border-green-200 rounded-md p-3">
                {successMessage}
              </p>
            )}
            {form.formState.errors.name && (
              <p className="text-red-500 text-sm">
                {form.formState.errors.name.message}
              </p>
            )}
            <div className="space-y-2">
              <Label className="text-gray-700" htmlFor="name">
                Name
              </Label>
              <Input
                id="name"
                placeholder="Rita Adekunle"
                type="text"
                required
                className="border-gray-300 focus:border-primary focus:ring-primary"
                {...form.register("name")}
              />
            </div>
            <div className="space-y-2">
              <Label className="text-gray-700" htmlFor="email">
                Email
              </Label>
              <Input
                id="email"
                placeholder="rita@example.com"
                type="email"
                required
                className="border-gray-300 focus:border-primary focus:ring-primary"
                {...form.register("email")}
              />
            </div>
            <div className="space-y-2">
              <Label className="text-gray-700" htmlFor="password">
                Password
              </Label>
              <Input
                id="password"
                placeholder="********"
                type="password"
                required
                minLength={8}
                className="border-gray-300 focus:border-primary focus:ring-primary"
                {...form.register("password")}
              />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <Button
              type="submit"
              disabled={form.formState.isSubmitting}
              className="w-full bg-primary  hover:bg-primary/90"
            >
              {form.formState.isSubmitting ? "Creating account..." : "Sign Up"}
            </Button>
            <p className="text-sm text-center text-gray-600">
              Already have an account?{" "}
              <Link
                href={"/sign-in"}
                className="text-primary font-medium hover:underline"
              >
                Sign In
              </Link>
            </p>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
