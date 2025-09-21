import Link from "next/link";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

async function Navbar() {
  const session = await getServerSession(authOptions);
  console.log(session?.user, "navbar");

  return (
    <nav className="flex justify-between items-center bg-gray-950 text-white px-5 py-3">
      <Link href="/" className="text-xl font-bold">
        NextAuth
      </Link>

      <ul className="flex gap-x-4 items-center">
        {!session?.user ? (
          <>
            <li>
              <Link href="/auth/login">Login</Link>
            </li>
            <li>
              <Link href="/auth/register">Register</Link>
            </li>
          </>
        ) : (
          <>
            <li>
              <Link href="/dashboard">Dashboard</Link>
            </li>
            <li>
              <Link href="/api/auth/signout">Logout</Link>
            </li>
            <Link
              href="/dashboard/profile"
              className="w-10 h-10 rounded-full bg-slate-100 flex justify-center items-center"
            >
              <p className="uppercase text-gray-900 font-bold">
                {session.user.name.charAt(0)}
              </p>
            </Link>
          </>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;
