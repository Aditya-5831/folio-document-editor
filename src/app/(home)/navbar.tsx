import Link from "next/link";
import Image from "next/image";
import { SearchInput } from "./search-input";
import { Suspense } from "react";
import { UserButton, OrganizationSwitcher } from "@clerk/nextjs";

export const Navbar = () => {
  return (
    <nav className="flex items-center justify-between h-full w-full">
      <div className="flex gap-3 items-center shrink-0 pr-6">
        <Link href="/">
          <Image
            src="/logo.svg"
            alt="Logo"
            width={140}
            height={79}
            priority
            className="w-35 h-auto"
          />
        </Link>
      </div>
      <Suspense fallback={null}>
        <SearchInput />
      </Suspense>
      <div className="flex items-center gap-3 pl-6">
        <OrganizationSwitcher
          afterCreateOrganizationUrl="/"
          afterLeaveOrganizationUrl="/"
          afterSelectPersonalUrl="/"
        />
        <UserButton />
      </div>
    </nav>
  );
};
