import { Link } from "react-router";
import { Code2Icon } from "lucide-react";

function Logo({ to = "/", onClick }) {
  return (
    <Link to={to} onClick={onClick} className="group flex items-center gap-2.5">
      <div className="relative size-9 rounded-xl bg-linear-to-br from-primary to-secondary text-primary-content grid place-items-center shadow-lg shadow-primary/25 transition-transform group-hover:scale-105">
        <Code2Icon className="size-5" strokeWidth={2.5} />
      </div>
      <span className="font-mono font-bold text-lg tracking-tight">
        Code<span className="text-gradient">Arena</span>
      </span>
    </Link>
  );
}

export default Logo;
