import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Modal } from '../common/Modal';
import { Input } from '../common/Input';
import { Button } from '../common/Button';
import { useDispatch, useSelector } from 'react-redux';
import { createDeliveryThunk } from '../../redux/deliverySlice';
import toast from 'react-hot-toast';

const addressSchema = z.object({
  contactName: z.string().min(1, 'Required'),
  phoneNumber: z.string().min(1, 'Required'),
  line1: z.string().min(1, 'Required'),
  line2: z.string().optional(),
  city: z.string().min(1, 'Required'),
  state: z.string().min(1, 'Required'),
  country: z.string().min(1, 'Required'),
  postalCode: z.string().min(1, 'Required'),
});

const packageSchema = z.object({
  description: z.string().min(1, 'Required'),
  weightKg: z.coerce.number().positive('Must be > 0'),
  lengthCm: z.coerce.number().positive('Must be > 0'),
  widthCm: z.coerce.number().positive('Must be > 0'),
  heightCm: z.coerce.number().positive('Must be > 0'),
  fragile: z.boolean().default(false),
});

const createSchema = z.object({
  senderAddress: addressSchema,
  receiverAddress: addressSchema,
  packageDetails: packageSchema,
  serviceType: z.enum(['DOMESTIC', 'EXPRESS', 'INTERNATIONAL']),
  scheduledPickupDate: z.string().optional(),
  declaredValue: z.coerce.number().optional(),
});

export function CreateShipmentModal({ isOpen, onClose }) {
  const dispatch = useDispatch();
  const createPending = useSelector((s) => s.delivery.createPending);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(createSchema),
    defaultValues: {
      serviceType: 'DOMESTIC',
      senderAddress: { country: 'India' },
      receiverAddress: { country: 'India' },
      packageDetails: { fragile: false },
    },
  });

  const onSubmit = async (data) => {
    try {
      await dispatch(createDeliveryThunk(data)).unwrap();
      toast.success('Shipment created successfully!');
      reset();
      onClose();
    } catch {
      toast.error('Failed to create shipment.');
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Create New Shipment">
      <form onSubmit={handleSubmit(onSubmit)} className="max-h-[80vh] space-y-5 overflow-y-auto pr-1">
        <div className="rounded-lg border border-[#E8EEF9] bg-[#F8FAFF] p-4">
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#64748B]">Service Type</label>
          <div className="grid grid-cols-3 gap-2">
            {['DOMESTIC', 'EXPRESS', 'INTERNATIONAL'].map((type) => (
              <label key={type} className="cursor-pointer">
                <input type="radio" value={type} {...register('serviceType')} className="peer sr-only" />
                <div className="rounded-lg border-2 border-[#E8EEF9] bg-white px-3 py-2 text-center text-xs font-medium text-[#1A3A8F] transition-all peer-checked:border-[#1A3A8F] peer-checked:bg-[#1A3A8F] peer-checked:text-white">
                  {type === 'DOMESTIC' ? 'Domestic' : type === 'EXPRESS' ? 'Express' : 'International'}
                </div>
              </label>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-[#E8EEF9] p-4">
          <h4 className="mb-3 text-xs font-semibold uppercase tracking-wide text-[#1A3A8F]">Sender Details</h4>
          <div className="grid gap-3 sm:grid-cols-2">
            <Input label="Contact Name" placeholder="e.g. Rahul Sharma" error={errors.senderAddress?.contactName?.message} {...register('senderAddress.contactName')} />
            <Input label="Phone" placeholder="+91 98765 43210" error={errors.senderAddress?.phoneNumber?.message} {...register('senderAddress.phoneNumber')} />
            <Input label="Address Line 1" placeholder="Street address" error={errors.senderAddress?.line1?.message} {...register('senderAddress.line1')} />
            <Input label="Address Line 2" placeholder="Apt, suite, etc." {...register('senderAddress.line2')} />
            <Input label="City" placeholder="e.g. Mumbai" error={errors.senderAddress?.city?.message} {...register('senderAddress.city')} />
            <Input label="State" placeholder="e.g. Maharashtra" error={errors.senderAddress?.state?.message} {...register('senderAddress.state')} />
            <Input label="Country" placeholder="India" error={errors.senderAddress?.country?.message} {...register('senderAddress.country')} />
            <Input label="PIN Code" placeholder="400001" error={errors.senderAddress?.postalCode?.message} {...register('senderAddress.postalCode')} />
          </div>
        </div>

        <div className="rounded-lg border border-[#E8EEF9] p-4">
          <h4 className="mb-3 text-xs font-semibold uppercase tracking-wide text-[#1A3A8F]">Receiver Details</h4>
          <div className="grid gap-3 sm:grid-cols-2">
            <Input label="Contact Name" placeholder="e.g. Priya Patel" error={errors.receiverAddress?.contactName?.message} {...register('receiverAddress.contactName')} />
            <Input label="Phone" placeholder="+91 98765 43210" error={errors.receiverAddress?.phoneNumber?.message} {...register('receiverAddress.phoneNumber')} />
            <Input label="Address Line 1" placeholder="Street address" error={errors.receiverAddress?.line1?.message} {...register('receiverAddress.line1')} />
            <Input label="Address Line 2" placeholder="Apt, suite, etc." {...register('receiverAddress.line2')} />
            <Input label="City" placeholder="e.g. Delhi" error={errors.receiverAddress?.city?.message} {...register('receiverAddress.city')} />
            <Input label="State" placeholder="e.g. Delhi" error={errors.receiverAddress?.state?.message} {...register('receiverAddress.state')} />
            <Input label="Country" placeholder="India" error={errors.receiverAddress?.country?.message} {...register('receiverAddress.country')} />
            <Input label="PIN Code" placeholder="110001" error={errors.receiverAddress?.postalCode?.message} {...register('receiverAddress.postalCode')} />
          </div>
        </div>

        <div className="rounded-lg border border-[#E8EEF9] p-4">
          <h4 className="mb-3 text-xs font-semibold uppercase tracking-wide text-[#1A3A8F]">Package Details</h4>
          <div className="grid gap-3 sm:grid-cols-2">
            <Input label="Description" placeholder="What's inside?" error={errors.packageDetails?.description?.message} {...register('packageDetails.description')} />
            <Input label="Weight (kg)" type="number" step="0.1" placeholder="e.g. 2.5" error={errors.packageDetails?.weightKg?.message} {...register('packageDetails.weightKg')} />
            <Input label="Length (cm)" type="number" step="0.1" placeholder="e.g. 30" error={errors.packageDetails?.lengthCm?.message} {...register('packageDetails.lengthCm')} />
            <Input label="Width (cm)" type="number" step="0.1" placeholder="e.g. 20" error={errors.packageDetails?.widthCm?.message} {...register('packageDetails.widthCm')} />
            <Input label="Height (cm)" type="number" step="0.1" placeholder="e.g. 15" error={errors.packageDetails?.heightCm?.message} {...register('packageDetails.heightCm')} />
            <div className="flex items-center gap-2 pt-7">
              <input type="checkbox" id="fragile" {...register('packageDetails.fragile')} className="h-4 w-4 accent-[#1A3A8F]" />
              <label htmlFor="fragile" className="text-sm text-[#1E293B]">Fragile item</label>
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-[#E8EEF9] p-4">
          <h4 className="mb-3 text-xs font-semibold uppercase tracking-wide text-[#1A3A8F]">Additional Info</h4>
          <div className="grid gap-3 sm:grid-cols-2">
            <Input label="Scheduled Pickup" type="date" {...register('scheduledPickupDate')} />
            <Input label="Declared Value (₹)" type="number" step="0.01" placeholder="e.g. 5000" {...register('declaredValue')} />
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <Button variant="ghost" onClick={onClose} type="button">Cancel</Button>
          <Button variant="primary" type="submit" isLoading={createPending}>Create Shipment</Button>
        </div>
      </form>
    </Modal>
  );
}
