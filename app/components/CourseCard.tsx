"use client";

import { motion } from "framer-motion";
import { BookOpen, Code, Palette, Laptop } from "lucide-react";

const icons = {
  BookOpen,
  code: Code,
  palette: Palette,
  Laptop,
  Javascript: Laptop,
  
};

type CourseCardProps = {
  title: string;
  progress: number;
  icon_name: string;
};

export default function CourseCard({
  title,
  progress,
  icon_name,
}: CourseCardProps) {
  const Icon = icons[icon_name as keyof typeof icons];

  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
      }}
      className="border border-slate-700 bg-slate-800 rounded-xl p-5 mb-4 shadow-lg"
    >
      <h2 className="text-xl font-bold">{title}</h2>

      <p className="mt-2">Progress: {progress}%</p>

      <div className="w-full bg-gray-700 rounded-full h-3 mt-2">
        <div
          className="bg-green-500 h-3 rounded-full"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mt-3">
        {Icon && <Icon size={30} />}
      </div>
    </motion.div>
  );
}