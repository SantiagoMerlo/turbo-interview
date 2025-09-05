import { useState } from "react";
import axios from "axios";
import { IProduct } from "@/interfaces";
import { STORE_ADDRESS } from "@/constant/store";
import router from "next/router";
import { DTOShipment } from "@/interfaces/dtoShipment";
import { toast } from "react-toastify";

type BuyProductResult = {
  buy: (product: IProduct, toAddress: DTOShipment) => Promise<void>;
  loading: boolean;
  labelUrl: string | null;
  trackingUrl: string | null;
};

export const useBuyProduct = (): BuyProductResult => {
  const [loading, setLoading] = useState(false);
  const [labelUrl, setLabelUrl] = useState<string | null>(null);
  const [trackingUrl, setTrackingUrl] = useState<string | null>(null);

  const buy = async (product: IProduct, toAddress: DTOShipment) => {

    setLoading(true);
    setLabelUrl(null);
    setTrackingUrl(null);

    try {
      const { data } = await axios.post("/api/shipment", {
        fromAddress: STORE_ADDRESS,
        toAddress: {...toAddress, country: 'US'},
        parcel: {
          length: product.length,
          width: product.width,
          height: product.height,
          weight: product.weight,
        },
      });

      if (data.labelUrl) {
        toast.success('Purchase completed!')
        router.push({
          pathname: "/order",
          query: {
            labelUrl: data.labelUrl,
            trackingUrl: data.trackingUrl,
            productName: product.name,
          },
        });
      } else {
        toast.error('Error processing purchase')
      }
    } catch (error) {
      console.error(error);
      toast.error('Error processing purchase')
    } finally {
      setLoading(false);
    }
  };

  return { buy, loading, labelUrl, trackingUrl };
};
