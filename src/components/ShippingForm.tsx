import { TextInput } from "@/components/Base/TextInput";
import { Button } from "@/components/Base/Button";
import { SelectInput } from "@/components/Base/SelectInput";
import { usAddresses } from "@/constant/validCities";
import { BaseModal } from "./Base/BaseModal";
import { useForm } from "react-hook-form";
import { DTOShipment } from "@/interfaces/dtoShipment";

interface ShipmentFormProps {
  modalOpen: boolean;
  onSubmit: (data: DTOShipment) => void;
  closeModal: () => void;
  loading?: boolean;
}

export const ShipmentForm = ({
  modalOpen,
  onSubmit,
  closeModal,
  loading,
}: ShipmentFormProps) => {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<DTOShipment>();

  return (
    <BaseModal
      openModal={modalOpen}
      handleClose={closeModal}
      title="Enter Address"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
        <TextInput
          label="Full Name"
          placeholder="John Doe"
          {...register("name", { required: "Name is required" })}
          error={errors.name?.message}
        />
        <TextInput
          label="Street Address"
          placeholder="123 Main St"
          {...register("street", { required: "Street is required" })}
          error={errors.street?.message}
        />
        <SelectInput
          label="City"
          {...register("city", { required: "City is required" })}
          error={errors.city?.message}
          options={usAddresses.map((c) => ({
            label: `${c.city}, ${c.state}`,
            value: c.city,
          }))}
          onChange={(e) => {
            const city = usAddresses.find((c) => c.city === e.target.value);
            if (city) {
              setValue("state", city.state);
              setValue("zip", city.zip);
            }
          }}
        />
        <Button
          type="submit"
          variant="primary"
          disabled={loading}
          className="mt-4 px-4 py-2 rounded bg-neonMagenta text-cyberBg font-semibold hover:bg-neonCyan transition-colors"
        >
          {loading ? "Processing..." : "Submit"}
        </Button>
      </form>
    </BaseModal>
  );
};
