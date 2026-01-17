import { Logo } from "@/components/icons";
import { SignupForm } from "@/components/signup-form";
import Link from "next/link";

export default function SignupPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4">
       <div className="mx-auto w-full max-w-sm">
        <div className="flex flex-col items-center text-center mb-6">
          <Link href="/">
            <Logo className="size-12 text-primary mb-4" />
          </Link>
          <h1 className="text-2xl font-semibold tracking-tight font-headline">
              Create an account
          </h1>
          <p className="text-sm text-muted-foreground">
              Enter your email and password below to create your account
          </p>
        </div>
        <SignupForm />
      </div>
    </div>
  );
}
