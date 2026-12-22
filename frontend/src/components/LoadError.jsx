import { RotateCwIcon } from "lucide-react";

function LoadError({ message, onRetry }) {
  return (
    <div className="col-span-full text-center py-14" role="alert">
      <p className="font-semibold mb-1">{message}</p>
      <p className="text-sm text-base-content/60 mb-5">
        Check your connection, or try again in a moment.
      </p>
      <button onClick={onRetry} className="btn btn-sm gap-2">
        <RotateCwIcon className="size-4" />
        Try again
      </button>
    </div>
  );
}

export default LoadError;
