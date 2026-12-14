"use client";

import { motion } from "framer-motion";
import { Img } from "@/components/ui/Img";
import { Icon } from "@/components/ui/Icon";

type Value = { title: string; text: string; image: string; icon: string };

// each card enters from, then keeps gliding along, its own direction: left, right, top, bottom
const dirs = [
  { enter: { x: -90 }, drift: { x: [-12, 12] } },
  { enter: { y: -90 }, drift: { y: [-12, 12] } },
  { enter: { x: 90 }, drift: { x: [12, -12] } },
  { enter: { y: 90 }, drift: { y: [12, -12] } },
  { enter: { x: -90 }, drift: { x: [12, -12] } },
  { enter: { x: 90 }, drift: { y: [-12, 12] } },
];

export function ValueCards({ items }: { items: Value[] }) {
  return (
    <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((v, i) => {
        const d = dirs[i % dirs.length];
        return (
          <motion.div
            key={v.title}
            initial={{ opacity: 0, ...d.enter }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: (i % 3) * 0.08 }}
          >
            <motion.div
              animate={d.drift}
              transition={{ duration: 3.6 + (i % 3) * 0.5, ease: "easeInOut", repeat: Infinity, repeatType: "mirror", delay: i * 0.2 }}
              className="group overflow-hidden rounded-[1.75rem] bg-white shadow-soft ring-1 ring-forest-900/5 transition-shadow duration-500 hover:shadow-lift"
            >
              <div className="relative h-48 overflow-hidden">
                <motion.div
                  className="absolute inset-0"
                  animate={{ scale: [1, 1.12] }}
                  transition={{ duration: 6 + i, ease: "easeInOut", repeat: Infinity, repeatType: "mirror" }}
                >
                  <Img src={v.image} alt="" sizes="380px" />
                </motion.div>
                <span className="absolute -bottom-6 left-6 grid h-14 w-14 place-items-center rounded-full bg-lime text-forest-900 ring-4 ring-white"><Icon name={v.icon} className="h-6 w-6" /></span>
              </div>
              <div className="p-6 pt-9"><h3 className="font-sans text-xl font-bold text-forest-900">{v.title}</h3><p className="mt-1.5 text-ink/65">{v.text}</p></div>
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}
