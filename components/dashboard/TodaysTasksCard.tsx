"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { PriorityBadge } from "@/components/ui/PriorityBadge";

type Task = {
  id: number;
  text: string;
  priority: "critical" | "high" | "medium" | "low";
  complete: boolean;
};

export function TodaysTasksCard() {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 1,
      text: "Set Rummies lineup",
      priority: "critical",
      complete: false,
    },
    {
      id: 2,
      text: "Review waivers",
      priority: "high",
      complete: false,
    },
    {
      id: 3,
      text: "Check injury report",
      priority: "medium",
      complete: false,
    },
    {
      id: 4,
      text: "Look for trade opportunities",
      priority: "low",
      complete: false,
    },
  ]);

  function toggleTask(id: number) {
    setTasks((current) =>
      current.map((task) =>
        task.id === id
          ? { ...task, complete: !task.complete }
          : task
      )
    );
  }

  const completed = tasks.filter((task) => task.complete).length;
  const progress = (completed / tasks.length) * 100;

  return (
    <Card title="Today's Tasks">
      <div className="space-y-4">

        <div>
          <div className="mb-2 flex justify-between text-sm">
            <span>{completed} / {tasks.length} Complete</span>
            <span>{Math.round(progress)}%</span>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-[#4A9EFF] transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="space-y-3">
          {tasks.map((task) => (
            <button
              key={task.id}
              onClick={() => toggleTask(task.id)}
              className="flex w-full items-start gap-3 rounded-xl p-3 transition-all duration-200 hover:bg-white/5 active:scale-[0.98]"
            >
              <div
                className={`mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                  task.complete
                    ? "border-[#4A9EFF] bg-[#4A9EFF] scale-110"
                    : "border-white/20"
                }`}
              >
                <svg
                  viewBox="0 0 24 24"
                  className={`h-4 w-4 transition-all duration-300 ${
                    task.complete
                      ? "scale-100 opacity-100"
                      : "scale-0 opacity-0"
                  }`}
                  fill="none"
                  stroke="white"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>

              <div className="flex-1 text-left">
                <p
                  className={`font-medium transition-all duration-300 ${
                    task.complete
                      ? "text-gray-500 line-through"
                      : "text-white"
                  }`}
                >
                  {task.text}
                </p>

                <div className="mt-2">
                  <PriorityBadge
                    priority={task.complete ? "complete" : task.priority}
                  />
                </div>
              </div>
            </button>
          ))}
        </div>

      </div>
    </Card>
  );
}