import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useStore } from "@/context/store-context";

/**
 * Floating pill toast banner at the bottom center of the viewport.
 */
export function ToastBanner() {
  const { toastMessage } = useStore();

  return (
    <AnimatePresence>
      {toastMessage && (
        <motion.div
          key={toastMessage}
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.96 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-5 sm:bottom-6 left-1/2 z-50 w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 pointer-events-none"
        >
          <div className="flex items-center gap-2 rounded-full border border-[#f2ca50]/45 bg-[#2a2a2a]/95 px-4 sm:px-5 py-2.5 text-[12px] sm:text-[13px] text-[#e5e2e1] shadow-2xl backdrop-blur-md">
            <CheckCircle2 className="h-4 w-4 text-[#f2ca50] shrink-0" />
            <span className="truncate">{toastMessage}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
