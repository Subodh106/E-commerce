"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, type SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { SignUpUserSchema } from "@/Schema/SignUpUserSchema";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldContent, FieldError, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRegister } from "@/hooks/query-hooks/auth/use-auth-mutations";
import { getBackendErrorMessage, getBackendValidationErrors } from "@/lib/api-errors";
import { toast } from "sonner";

type SignUpValues = z.infer<typeof SignUpUserSchema>;

export default function SignUpPage() {
  const router = useRouter();
  const registerUser = useRegister();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<SignUpValues>({
    resolver: zodResolver(SignUpUserSchema),
    defaultValues: { email: "", username: "", password: "" },
  });

  const onSubmit: SubmitHandler<SignUpValues> = async (credentials) => {
    try {
      const response = await registerUser.mutateAsync(credentials);
      toast.success(response.message);
      router.replace("/home");
    } catch (error: unknown) {
      const message = getBackendErrorMessage(error, "Sign up failed. Please try again.");
      const validationErrors = getBackendValidationErrors(error);
      if (validationErrors?.email) {
        setError("email", { type: "server", message: validationErrors.email });
      }
      if (validationErrors?.username) {
        setError("username", { type: "server", message: validationErrors.username });
      }
      if (validationErrors?.password) {
        setError("password", { type: "server", message: validationErrors.password });
      }
      setError("root", { type: "server", message });
      toast.error(message);
    }
  };

  return (
    <Card className="dark:bg-slate-950">
      <CardHeader>
        <CardTitle>Create your account</CardTitle>
        <CardDescription>Register with your email address.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)}>
          <FieldGroup>
            <Field>
              <FieldContent>
                <Label htmlFor="signup-email">Email</Label>
                <Input id="signup-email" type="email" autoComplete="email" required {...register("email")} />
              </FieldContent>
              {errors.email && <FieldError>{errors.email.message}</FieldError>}
            </Field>
            <Field>
              <FieldContent>
                <Label htmlFor="signup-username">Username</Label>
                <Input id="signup-username" autoComplete="username" required {...register("username")} />
              </FieldContent>
              {errors.username && <FieldError>{errors.username.message}</FieldError>}
            </Field>
            <Field>
              <FieldContent>
                <Label htmlFor="signup-password">Password</Label>
                <Input id="signup-password" type="password" autoComplete="new-password" required {...register("password")} />
              </FieldContent>
              {errors.password && <FieldError>{errors.password.message}</FieldError>}
            </Field>
            {errors.root && <FieldError>{errors.root.message}</FieldError>}
          </FieldGroup>
          <div className="mt-5 flex justify-center">
            <Button type="submit" className="px-5" disabled={registerUser.isPending}>
              {registerUser.isPending ? "Creating account..." : "Sign up"}
            </Button>
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex flex-col items-center justify-center gap-2">
        <CardDescription>Already have an account?</CardDescription>
        <Link href="/login" className="text-sm font-medium text-primary underline">
          Log in
        </Link>
      </CardFooter>
    </Card>
  );
}
