import { IProduct } from "@/interfaces";
import Image from "next/image";
import { Button } from "./Base/Button";

type Props = {
  product: IProduct;
  onBuy: (product: IProduct) => void;
  loading: boolean;
};

export default function ProductCard({ product, onBuy, loading }: Props) {
  const handleClick = (e: React.FormEvent) => {
    e.preventDefault();
    onBuy(product);
  };

  return (
    <div className="w-full mx-4 bg-[#0f0f0f] border border-neonCyan shadow-sm rounded-xl flex flex-col hover:shadow-neonMagenta transition-shadow duration-300">
      {product.img && (
        <div className="flex gap-2 overflow-x-auto scrollbar-thin scrollbar-thumb-neonCyan scrollbar-track-gray-900">
          <Image
            src={product.img}
            alt={product.name}
            className="rounded-t-lg w-full h-96 object-cover"
            width={250}
            height={250}
          />
        </div>
      )}
      <div className="px-4 my-8">
      <h2 className="text-2xl font-extrabold text-neonMagenta text-center tracking-wider mb-2 hover:animate-glitch">
        {product.name}
      </h2>
      <p className="mt-1 text-gray-300 flex-1">{product.description}</p>
      
      <p className="mt-2 text-neonCyan font-bold text-lg text-right">${product.price}</p>
      <Button
        disabled={loading}
        variant="primary"
        onClick={handleClick}
        className="mt-auto px-4 py-2 rounded font-bold hover:bg-neonPink transition-colors duration-300 w-full"
      >
        {loading ? "Processing..." : "Buy"}
      </Button>
    </div>
          </div>
  );
}
