import { products } from "@/mocks/products";
import type { NextApiRequest, NextApiResponse } from "next";

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    setTimeout(() => {
      res.status(200).json(products);
    }, 300);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch products" });
  }
}