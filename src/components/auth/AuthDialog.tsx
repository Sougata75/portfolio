"use client";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Button } from "../ui/button";
import { useCommon } from "@/store/useCommon";
import { Field, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthInterface } from "@/typescript/interface/auth.interface";
import { LoginSchema } from "@/services/validation/auth/auth.validation";
import { useRouter } from "next/navigation";

function AuthDialog() {
  const { authDialog, isLoginPending, authDialogclose, logInFunction} = useCommon();
  const navigate = useRouter();

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<AuthInterface>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async(data: AuthInterface) => {
    const isSccess = await logInFunction(data);
    
    if(isSccess){
    navigate.push("/dashboard")
    reset();
    authDialogclose();
    }
  };

  return (
    <Dialog open={authDialog} onOpenChange={() => authDialogclose()}>
      <DialogContent className="sm:max-w-sm">
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>
              Make changes to your profile here. Click save when you&apos;re
              done.
            </DialogDescription>
          </DialogHeader>
          <Field>
            <FieldLabel>Email</FieldLabel>
            <Input type="email" className="cursor-target" {...register("email")} />
            {errors.email && (
              <span className="text-xs mb-2 text-red-500 capitalize">
                {errors.email?.message}
              </span>
            )}
          </Field>
          <Field>
            <FieldLabel>Password</FieldLabel>
            <Input type="password" className="cursor-target" {...register("password")} />
            {errors.password && (
              <span className="text-xs mb-2 text-red-500 capitalize">
                {errors.password?.message}
              </span>
            )}
          </Field>
          <DialogFooter>
            <DialogClose render={<Button variant="outline">Cancel</Button>} />
            <Button type="submit" disabled={isLoginPending}>Login</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default AuthDialog;
