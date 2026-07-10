"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

import AuthLayout from "@/components/auth/AuthLayout";
import AuthInput from "@/components/auth/AuthInput";
import AuthButton from "@/components/auth/AuthButton";

export default function SignUpPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const backendBase = `${window.location.protocol}//${window.location.hostname}:5000`;

      const response = await fetch(`${backendBase}/signup`, {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          name,
          email,
          password,
        }),
      });

      let data: any = {};

      try {
        data = await response.json();
      } catch {}

      if (!response.ok) {
        alert(data.error || "Signup Failed");
        return;
      }

      alert("Account created successfully!");

      router.push("/signin");
    } catch (error) {
      console.error(error);
      alert("Unable to connect to backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Sign Up"
      subtitle="Create a new account to get started"
    >
      <form
        onSubmit={handleSubmit}
        autoComplete="off"
        className="space-y-0"
      >
        <AuthInput
          label="Full Name"
          placeholder="Enter your full name"
          value={name}
          autoComplete="name"
          onChange={(e) => setName(e.target.value)}
        />

        <AuthInput
          label="Email"
          type="email"
          placeholder="Enter your email"
          value={email}
          autoComplete="off"
          onChange={(e) => setEmail(e.target.value)}
        />

        <AuthInput
          label="Password"
          type="password"
          placeholder="Create a password"
          value={password}
          autoComplete="new-password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <AuthInput
          label="Confirm Password"
          type="password"
          placeholder="Confirm your password"
          value={confirmPassword}
          autoComplete="new-password"
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        <AuthButton
          text={loading ? "Creating Account..." : "Sign Up"}
        />
      </form>

      <p className="mt-8 text-center text-gray-400">
        Already have an account?{" "}
        <Link
          href="/signin"
          className="font-medium text-purple-400 hover:text-purple-300"
        >
          Sign In
        </Link>
      </p>
    </AuthLayout>
  );
}