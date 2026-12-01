"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useForm, type SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { loginUserSchema } from "@/Schema/LoginUserSchema";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldContent, FieldError, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLogin } from "@/hooks/query-hooks/auth/use-auth-mutations";
import { getBackendErrorMessage, getBackendValidationErrors } from "@/lib/api-errors";
import { toast } from "sonner";

type LoginValues = z.infer<typeof loginUserSchema>;

export function LoginForm({ audience }: { audience: "user" | "admin" }) {
  const router = useRouter();
  const login = useLogin();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginUserSchema),
    defaultValues: { email: "", password: "" },
  });
  const isAdmin = audience === "admin";

  const onSubmit: SubmitHandler<LoginValues> = async (credentials) => {
    try {
      const response = await login.mutateAsync({ credentials, audience });
      toast.success(response.message);
      router.replace(isAdmin ? "/admin" : "/home");
    } catch (error: unknown) {
      const message = getBackendErrorMessage(error, "Login failed. Please try again.");
      const validationErrors = getBackendValidationErrors(error);
      if (validationErrors?.email) {
        setError("email", { type: "server", message: validationErrors.email });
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
        <CardTitle>{isAdmin ? "Admin login" : "Login to your account"}</CardTitle>
        <CardDescription>
          {isAdmin
            ? "Sign in with an administrator account."
            : "Enter your email and password to sign in."}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)}>
          <FieldGroup>
            <Field>
              <FieldContent>
                <Label htmlFor="login-email">Email</Label>
                <Input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  required
                  {...register("email")}
                />
                {errors.email && <FieldError>{errors.email.message}</FieldError>}
              </FieldContent>
            </Field>
            <Field>
              <FieldContent>
                <Label htmlFor="login-password">Password</Label>
                <Input
                  id="login-password"
                  type="password"
                  autoComplete="current-password"
                  required
                  {...register("password")}
                />
                {errors.password && <FieldError>{errors.password.message}</FieldError>}
              </FieldContent>
            </Field>
            {errors.root && <FieldError>{errors.root.message}</FieldError>}
          </FieldGroup>
          <div className="mt-5 flex justify-center">
            <Button className="px-5" type="submit" disabled={login.isPending}>
              {login.isPending ? "Signing in..." : "Log in"}
            </Button>
          </div>
        </form>
      </CardContent>
      {!isAdmin && (
        <CardFooter className="flex flex-col items-center justify-center gap-3">
          <CardDescription>Need an account?</CardDescription>
          <Link href="/signup" className="text-sm font-medium text-primary underline">
            Create an account
          </Link>
          <Link href="/admin/login" className="text-sm text-muted-foreground underline">
            Administrator login
          </Link>
        </CardFooter>
      )}
    </Card>
  );
}
