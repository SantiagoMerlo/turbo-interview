import { GetServerSideProps } from "next";
import axios from "axios";
import { IProduct } from "@/interfaces";
import ProductCard from "@/components/ProductCard";
import { Navbar } from "@/components/Navbar";
import { useState } from "react";
import { useBuyProduct } from "@/hooks/useBuyItem";
import { DTOShipment } from "@/interfaces/dtoShipment";
import { ShipmentForm } from "@/components/ShippingForm";


export const getServerSideProps: GetServerSideProps<Props> = async () => {
  const res = await axios.get<IProduct[]>("http://localhost:3000/api/products");
  return {
    props: {
      products: res.data,
    },
  };
};

interface Props {
  products: IProduct[];
}

export default function Home({ products }: Props) {
  const { buy, loading } = useBuyProduct();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectProduct, setSelectProduct] = useState<IProduct>();

  const handleBuyClick = (product: IProduct) => {
    setSelectProduct(product);
    setModalOpen(true);
  };

  const onSubmit = async (data: DTOShipment) => {
    if (selectProduct) await buy(selectProduct, data);
    setModalOpen(false);
  };

  const closeModal = () => setModalOpen(false);

  return (
    <main className="min-h-screen p-6 bg-cyberBg text-cyberText font-cyber">
      <Navbar />
      <ShipmentForm modalOpen={modalOpen} onSubmit={onSubmit} closeModal={closeModal} />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-4">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            loading={loading}
            onBuy={handleBuyClick}
            product={product}
          />
        ))}
      </div>
    </main>
  );
}
