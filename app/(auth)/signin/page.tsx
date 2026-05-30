import Link from "next/link";

export default function SignIn() {
  return (
    <div>
      SignIn Page
      <br />
      <Link href={"/signup"}>Don't have a Account</Link>
    </div>
  );
}
