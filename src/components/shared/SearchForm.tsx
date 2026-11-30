"use client";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";

const SearchForm = ({
  className,
  onSearch,
}: {
  className?: string;
  onSearch?: () => void;
}) => {
  const router = useRouter();
  const [text, setText] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const term = text.trim();
    if (!term) return;
    router.push(`/menu-items?searchTerm=${encodeURIComponent(term)}`);
    onSearch?.();
  };

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      className={cn("relative flex items-center", className)}
    >
      <Input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Search items..."
        aria-label="Search items"
        className="w-full rounded-full pl-10 pr-24"
      />
      <Search
        className="pointer-events-none absolute left-4 font-light"
        size={20}
      />
      <Button
        type="submit"
        className="absolute right-0 rounded-l-none rounded-r-full bg-primary-green hover:bg-primary-black/80"
      >
        Search
      </Button>
    </form>
  );
};

export default SearchForm;
