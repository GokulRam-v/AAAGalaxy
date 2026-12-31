import React from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

/**
 * Modal dialog for editing the recipient name and shipping address during checkout.
 */
export function AddressDialog({
  open,
  onOpenChange,
  editName,
  setEditName,
  editLine,
  setEditLine,
  editCity,
  setEditCity,
  onSubmit,
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="space-y-4">
        <DialogTitle>Update Shipping Address</DialogTitle>
        <form onSubmit={onSubmit} className="space-y-3">
          <div>
            <label className="mb-1 block text-[11px] uppercase tracking-wider text-[#d0c5af]">
              Recipient Name
            </label>
            <Input
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
            />
          </div>
          <div>
            <label className="mb-1 block text-[11px] uppercase tracking-wider text-[#d0c5af]">
              Street Address
            </label>
            <Input
              value={editLine}
              onChange={(e) => setEditLine(e.target.value)}
            />
          </div>
          <div>
            <label className="mb-1 block text-[11px] uppercase tracking-wider text-[#d0c5af]">
              City, State &amp; PIN
            </label>
            <Input
              value={editCity}
              onChange={(e) => setEditCity(e.target.value)}
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-lg bg-[#d4af37] py-2.5 text-[13px] font-semibold tracking-widest uppercase text-[#131313] hover:bg-[#f2ca50] transition-colors cursor-pointer"
          >
            Save Address
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
