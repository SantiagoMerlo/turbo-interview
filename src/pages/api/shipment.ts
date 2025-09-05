import { IError } from "@/interfaces/error";
import { NextApiRequest, NextApiResponse } from "next";
import { STORE_ADDRESS } from "@/constant/store";
import EasyPostClient from "@easypost/api";

export interface IPostShipment {
  toAddress: {
    name: string;
    street1: string;
    city: string;
    state: string;
    zip: string;
    country: string;
    phone: string;
  };
  parcel: {
    length: number;
    width: number;
    height: number;
    weight: number;
  };
}

export interface IShipment {
  trackingUrl?: string;
  labelUrl: string;
}

const api = new EasyPostClient(process.env.EASYPOST_API_KEY!);

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<IShipment | IError>
) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }
  try {
    const { toAddress, parcel } = req.body;

    const to = await api.Address.create(toAddress);

    const shipment = await api.Shipment.create({
      from_address: STORE_ADDRESS,
      to_address: to,
      parcel,
    });

    const purchasedShipment = await api.Shipment.buy(shipment.id, shipment?.lowestRate());
    res.status(200).json({
      labelUrl: purchasedShipment.postage_label.label_url,
      trackingUrl: purchasedShipment.tracking_code
        ? `https://tools.usps.com/go/TrackConfirmAction?tLabels=${purchasedShipment.tracking_code}`
        : undefined,
    });
  } catch (error: any) {
    console.error(error);
    res
      .status(500)
      .json({ error: error.message || "Failed to create shipment" });
  }
}
