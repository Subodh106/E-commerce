"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useForm, type SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { SignUpUserSchema } from "@/Schema/SignUpUserSchema";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldContent, FieldError, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRegisterAdmin } from "@/hooks/query-hooks/auth/use-auth-mutations";
import { getBackendErrorMessage, getBackendValidationErrors } from "@/lib/api-errors";
import { toast } from "sonner";

type AdminRegistrationValues = z.infer<typeof SignUpUserSchema>;

export default function AdminRegisterPage() {
  const createAdmin = useRegisterAdmin();
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<AdminRegistrationValues>({
    resolver: zodResolver(SignUpUserSchema),
    defaultValues: { email: "", username: "", password: "" },
  });

  const onSubmit: SubmitHandler<AdminRegistrationValues> = async (credentials) => {
    try {
      const response = await createAdmin.mutateAsync(credentials);
      toast.success(response.message);
      reset();
    } catch (error: unknown) {
      const message = getBackendErrorMessage(error, "Unable to create the admin account.");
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
    <Card>
      <CardHeader>
        <CardTitle>Register an administrator</CardTitle>
        <CardDescription>
          Only a signed-in administrator can create another admin account.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)}>
          <FieldGroup>
            <Field>
              <FieldContent>
                <Label htmlFor="admin-email">Email</Label>
                <Input id="admin-email" type="email" autoComplete="email" required {...register("email")} />
              </FieldContent>
              {errors.email && <FieldError>{errors.email.message}</FieldError>}
            </Field>
            <Field>
              <FieldContent>
                <Label htmlFor="admin-username">Username</Label>
                <Input id="admin-username" autoComplete="username" required {...register("username")} />
              </FieldContent>
              {errors.username && <FieldError>{errors.username.message}</FieldError>}
            </Field>
            <Field>
              <FieldContent>
                <Label htmlFor="admin-password">Password</Label>
                <Input id="admin-password" type="password" autoComplete="new-password" required {...register("password")} />
              </FieldContent>
              {errors.password && <FieldError>{errors.password.message}</FieldError>}
            </Field>
            {errors.root && <FieldError>{errors.root.message}</FieldError>}
          </FieldGroup>
          <div className="mt-5 flex justify-center">
            <Button type="submit" disabled={createAdmin.isPending}>
              {createAdmin.isPending ? "Creating admin..." : "Create admin"}
            </Button>
          </div>
        </form>
      </CardContent>
      <CardFooter className="justify-center">
        <Link href="/admin" className="text-sm font-medium text-primary underline">
          Return to admin dashboard
        </Link>
      </CardFooter>
    </Card>
  );
}
