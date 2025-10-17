"use client";
import useAppStore from "@/Store/useAppStore";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";
import { useState } from "react";

const UserAvatar = () => {
  const { handleLogOut } = useAppStore();
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleDialog = () => {
    setOpen(true);
    setMenuOpen(false);
  };

  const handleUserLogout = () => {
    handleLogOut();
    setOpen(false);
  };

  return (
    <>
      <DropdownMenu open={menuOpen} onOpenChange={setMenuOpen}>
        <DropdownMenuTrigger asChild>
          <Avatar className="w-10 h-10 cursor-pointer">
            <AvatarImage
              src="https://images.pexels.com/photos/997512/pexels-photo-997512.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="User Avatar"
            />
            <AvatarFallback className="bg-transparent border-2">
              A
            </AvatarFallback>
          </Avatar>
        </DropdownMenuTrigger>

        <DropdownMenuContent className="w-48">
          {/* User info label */}
          <DropdownMenuLabel>Hello, Shivam</DropdownMenuLabel>
          <DropdownMenuSeparator />

          <DropdownMenuGroup>
            {/* Dashboard Link */}
            <Link href="/dashboard">
              <DropdownMenuItem className="group hover:bg-[var(--active-color)] hover:text-white cursor-pointer">
                Dashboard
                <DropdownMenuShortcut className="text-[#0f0d0d86] group-hover:text-white">
                  Ctrl + D
                </DropdownMenuShortcut>
              </DropdownMenuItem>
            </Link>

            {/* Profile Link */}
            <Link href="/profile">
              <DropdownMenuItem className="group hover:bg-[var(--active-color)] hover:text-white cursor-pointer">
                Profile
                <DropdownMenuShortcut className="text-[#0f0d0d86] group-hover:text-white">
                  Ctrl + P
                </DropdownMenuShortcut>
              </DropdownMenuItem>
            </Link>
          </DropdownMenuGroup>

          <DropdownMenuSeparator />

          {/* Log out Button */}
          <DropdownMenuItem
            className="text-red-600 bg-red-100 cursor-pointer hover:bg-red-600 hover:text-white hover:font-semibold"
            onClick={handleDialog}
          >
            Log out
            <DropdownMenuShortcut>Ctrl + Q</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Confirmation Alert Dialog */}
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Are you sure you want to log out?
            </AlertDialogTitle>
            <AlertDialogDescription>
              You are about to log out of your account. You can log back in
              anytime by entering your credentials.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setOpen(false)}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              className="px-6 py-2 bg-red-600 text-white hover:text-white rounded-md hover:bg-red-700 transition duration-200"
              onClick={() => {
                handleUserLogout(); // Call the delete account handler
              }}
            >
              Continue
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default UserAvatar;
