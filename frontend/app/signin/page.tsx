"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

import AuthLayout from "@/components/auth/AuthLayout";
import AuthInput from "@/components/auth/AuthInput";
import AuthButton from "@/components/auth/AuthButton";

export default function SignInPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setLoading(true);

    try {
      const backendBase = `${window.location.protocol}//${window.location.hostname}:5000`;

      const response = await fetch(`${backendBase}/login`, {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          email,
          password,
        }),
      });

      let data: any = {};

      try {
        data = await response.json();
      } catch (err) {
        console.warn("No JSON response from backend", err);
      }

      if (!response.ok) {
        alert(data.error || "Login failed");
        return;
      }

      localStorage.setItem("token", data.token);

      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );

      router.replace("/dashboard/chat");
    } catch (error) {
      console.error(error);
      alert("Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Sign In"
      subtitle="Enter your credentials to access your account"
    >
      <form
        onSubmit={handleSubmit}
        autoComplete="on"
        className="space-y-1"
      >
        <AuthInput
          label="Email"
          type="email"
          placeholder="Enter your email"
          value={email}
          autoComplete="email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <AuthInput
          label="Password"
          type="password"
          placeholder="Enter your password"
          value={password}
          autoComplete="current-password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="mb-6 mt-2 flex items-center justify-between">
          <label className="flex items-center gap-2 text-sm text-gray-400">
            <input
              type="checkbox"
              className="h-4 w-4 accent-purple-600"
            />
            Remember me
          </label>

          <button
            type="button"
            className="text-sm text-purple-400 hover:text-purple-300"
          >
            Forgot Password?
          </button>
        </div>

        <AuthButton
          text={loading ? "Signing In..." : "Sign In"}
        />
      </form>

      <p className="mt-8 text-center text-gray-400">
        Don't have an account?{" "}
        <Link
          href="/signup"
          className="font-medium text-purple-400 hover:text-purple-300"
        >
          Sign Up
        </Link>
      </p>
    </AuthLayout>
  );
}