"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function ScrollIndicator() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{
                opacity: 1,
                y: [0, 8, 0],
            }}
            transition={{
                duration: 2,
                repeat: Infinity,
            }}
            className="
        absolute
        bottom-8
        left-1/2
        -translate-x-1/2
        text-white/70
      "
        >
            <ChevronDown size={30} />
        </motion.div>
    );
}