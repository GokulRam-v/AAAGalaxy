import React from "react";
import { useParams } from "react-router-dom";
import { ProductDetailClient } from "@/components/store/product-detail-client";

export default function ProductPage() {
  const { slug } = useParams();
  return <ProductDetailClient slug={slug || "maharani-kundan-choker"} />;
}
