import Link from "next/link";

export default function NotFound() {
  return (
    <main class="h-[70vh] w-full flex flex-col justify-center items-center bg-white">
      <h1 class="text-9xl font-extrabold text-[var(--active-color)] tracking-widest">
        404
      </h1>
      <div class="bg-[var(--green-color)] text-white px-2 text-sm rounded rotate-12 absolute">
        Page Not Found
      </div>

      <Link href="/"  
      className="py-2 px-3 bg-[var(--active-color)] hover:ring-4 transition-all ease-in-out duration-200 ring-[#190e588f] text-white mt-5 rounded-md"
      >Go to Home</Link>
    </main>
  );
}
