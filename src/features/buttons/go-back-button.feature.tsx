"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

export default function GoBackButtonFeature() {
  const router = useRouter();
  const goBack = () => {
    router.back();
  };
  return (
    <div className="w-[108px] h-[24px] flex justify-start items-center mr-[1123px]">
      <div onClick={goBack} className="flex flex-row cursor-pointer">
        <Image src={"/arrow-back.svg"} alt="" width={20} height={20} />
        <div className="text-black font-bold">GO BACK</div>
      </div>
    </div>
  );
}
