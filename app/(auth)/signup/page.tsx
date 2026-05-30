import Link from "next/link";

export default function SignUp() {
  return (
    <div>
      SignUp Page
      <br />
      <Link href={"/signin"}>Already have a Account</Link>
    </div>
  );
}
