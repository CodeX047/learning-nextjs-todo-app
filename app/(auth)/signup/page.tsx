import Link from "next/link";
import Image from "next/image";

export default function SignUp() {
  return (
    <div className="flex justify-center items-center h-screen flex-col">
      <Image
        src={"/signUp.svg"}
        alt="sign up svg"
        width={200}
        height={200}
        loading="eager"
        className="bg-zinc-900 rounded-4xl mb-4"
      />
      SignUp Page
      <br />
      <Link href={"/signin"}>Already have a Account</Link>
    </div>
  );
}
