import { useLocation } from 'react-router-dom';
import { PcbFabricationForm } from '@/components/forms/PcbFabricationForm';

export function PcbFabrication() {
  const location = useLocation();

  // Get prefilled data from navigation state
  const prefillData = location.state?.prefillData;

  return (
    <PcbFabricationForm
      defaultValues={prefillData}
    />
  );
}