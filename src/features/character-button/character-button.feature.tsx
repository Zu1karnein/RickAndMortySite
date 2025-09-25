"use client";

import Image from "next/image";

type CharacterButtonProps = {
  id: string;
  title: string;
  description?: string;
  date?: string;
  nameEp?: string;
  onClick?: (id: string) => void;
};

export default function CharacterButton({
  id,
  title,
  description,
  date,
  nameEp,
  onClick,
}: CharacterButtonProps) {
  return (
    <div
      onClick={onClick ? () => onClick(id) : undefined}
      className={`${
        onClick && "cursor-pointer hover:bg-gray-100"
      } px-2 flex justify-between border-b w-[413px] h-[64px]`}
    >
      <div className="">
        <div className="font-bold text-[16px] text-[#081F32]">{title}</div>
        <div className=" text-[#8E8E93]">{description}</div>
        {nameEp && <div className="text-[14px] text-[#6E798C]">{nameEp}</div>}
        {date && <div className="text-[#8E8E93] text-[10px]">{date}</div>}
      </div>
      {onClick && (
        <Image src="/arrow-right.svg" alt="" width={7.41} height={12} />
      )}
    </div>
  );
}
