"use client";
import { useState } from "react";
import * as client from "./client";
export default function ConnectionStatus() {
  const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
  const [status, setStatus] = useState<object | null>(null);
  const readStatus = async () => {
    setStatus(await client.fetchStatus());
  };
  return (
    <div id="wd-lab6-connection">
      <h3>MongoDB connection</h3>
      <a id="wd-lab6-status-link" className="text-blue-700 underline" href={`${HTTP_SERVER}/lab6/status`}>
        {HTTP_SERVER}/lab6/status
      </a>
      <br />
      <button type="button" id="wd-lab6-status" className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        onClick={readStatus}>Read connection status</button>
      <pre>{status ? JSON.stringify(status, null, 2) : "Click to read the connection status."}</pre>
      <hr />
    </div>
  );
}
