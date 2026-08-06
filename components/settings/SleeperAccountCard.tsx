"use client";

import { useEffect, useState } from "react";

import { useSleeper } from "@/hooks/useSleeper";

export function SleeperAccountCard() {
  const {
    username,
    user,
    leagues,
    connected,
    loading,
    error,
    connect,
    disconnect,
  } = useSleeper();

  const [input, setInput] = useState(username);

  useEffect(() => {
    setInput(username);
  }, [username]);

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
      <h2 className="text-lg font-semibold">
        Sleeper Account
      </h2>

      <p className="mt-2 text-sm text-muted">
        Connect your Sleeper account to sync your leagues.
      </p>

      <div className="mt-6">
        <label
          htmlFor="username"
          className="mb-2 block text-sm font-medium"
        >
          Sleeper Username
        </label>

        <input
          id="username"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter your Sleeper username"
          className="w-full rounded-xl border border-white/10 bg-background px-4 py-3 outline-none transition-colors focus:border-[#4A9EFF]"
        />
      </div>

      <button
        onClick={() => connect(input)}
        disabled={loading}
        className="mt-5 w-full rounded-xl bg-[#4A9EFF] px-4 py-3 font-medium text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "Connecting..." : connected ? "Reconnect" : "Connect"}
      </button>

      {connected && (
        <button
          onClick={disconnect}
          className="mt-3 w-full rounded-xl border border-white/10 px-4 py-3 transition-colors hover:bg-white/5"
        >
          Disconnect
        </button>
      )}

      {error && (
        <p className="mt-4 text-sm text-red-400">
          {error}
        </p>
      )}

      {user && (
        <div className="mt-6 rounded-xl border border-white/10 bg-background/40 p-4">
          <p className="font-medium">
            {user.display_name}
          </p>

          <p className="text-sm text-muted">
            @{user.username}
          </p>

          <p className="mt-4 text-sm">
            Connected leagues:{" "}
            <span className="font-medium">
              {leagues.length}
            </span>
          </p>
        </div>
      )}
    </div>
  );
}