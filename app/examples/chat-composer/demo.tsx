"use client";

import Stage from "@/components/examples/Stage";
import ChatComposer from "@/components/ChatComposer";

export default function Demo() {
  return (
    <Stage status="Send a prompt to see the replies. Tabs switch the context without changing the thread.">
      <div className="flex justify-center">
        <ChatComposer />
      </div>
    </Stage>
  );
}
