'use client'

import useAppStore from "@/Store/useAppStore";

const SignUpCard = () => {
    const {setAuthModalOpen} = useAppStore();
  return (
    <div onClick={setAuthModalOpen} className="bg-white cursor-pointer rounded-md">
      <img
        src="/career/register.png"
        className=" size-full object-contain"
        alt="register"
      />
    </div>
  );
};

export default SignUpCard;
