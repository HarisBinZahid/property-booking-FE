import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object({
  start_date: yup.string().required("Start date is required"),
  end_date: yup.string().required("End date is required"),
});

export default function BookingForm({ propertyId, onSubmit }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });
  return (
    <form
      onSubmit={handleSubmit((data) =>
        onSubmit({ ...data, property_id: propertyId })
      )}
      className="space-y-3"
    >
      <div>
        <label className="block text-sm">Start date</label>
        <input type="date" className="input" {...register("start_date")} />
        {errors.start_date && (
          <p className="text-red-600 text-sm">{errors.start_date.message}</p>
        )}
      </div>
      <div>
        <label className="block text-sm">End date</label>
        <input type="date" className="input" {...register("end_date")} />
        {errors.end_date && (
          <p className="text-red-600 text-sm">{errors.end_date.message}</p>
        )}
      </div>
      <button className="btn-primary">Request Booking</button>
    </form>
  );
}
