"use client";

interface Props {
  name: string;
}

export default function Welcome({ name }: Props) {
  return (
    <div className="mb-8 text-center">

      <h1 className="text-[42px] font-bold text-white">
        Welcome back, {name} 
      </h1>

      <p className="mt-2 text-[17px] text-gray-400">
        Ask anything and discover timeless wisdom.
      </p>

    </div>
  );
}