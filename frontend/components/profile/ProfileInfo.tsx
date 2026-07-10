"use client";

import { Mail, Shield, Calendar } from "lucide-react";

interface Props {
  email: string;
  accountType: string;
  memberSince: string;
}

export default function ProfileInfo({
  email,
  accountType,
  memberSince,
}: Props) {
  return (
    <div className="mt-6">

      {/* Email */}
      <div className="flex items-center justify-between border-b border-[#243A62] py-6">

        <div className="flex items-center gap-4">

          <div className="flex h-11 w-11 items-center justify-center rounded-md border border-[#243A62] text-[#D9B24C]">
            <Mail size={18} />
          </div>

          <span className="uppercase tracking-[4px] text-[13px] text-[#5C78A6]">
            Email
          </span>

        </div>

        <span className="text-lg text-white">
          {email}
        </span>

      </div>

      {/* Account Type */}
      <div className="flex items-center justify-between border-b border-[#243A62] py-6">

        <div className="flex items-center gap-4">

          <div className="flex h-11 w-11 items-center justify-center rounded-md border border-[#243A62] text-[#D9B24C]">
            <Shield size={18} />
          </div>

          <span className="uppercase tracking-[4px] text-[13px] text-[#5C78A6]">
            Account Type
          </span>

        </div>

        <span className="text-lg text-white">
          {accountType}
        </span>

      </div>

      {/* Member Since */}
      <div className="flex items-center justify-between border-b border-[#243A62] py-6">

        <div className="flex items-center gap-4">

          <div className="flex h-11 w-11 items-center justify-center rounded-md border border-[#243A62] text-[#D9B24C]">
            <Calendar size={18} />
          </div>

          <span className="uppercase tracking-[4px] text-[13px] text-[#5C78A6]">
            Member Since
          </span>

        </div>

        <span className="text-lg text-white">
          {memberSince}
        </span>

      </div>

    </div>
  );
}


