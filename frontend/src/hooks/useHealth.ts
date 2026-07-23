import { useQuery } from '@tanstack/react-query';

import { healthService } from '../services/HealthService';

export function useHealth() {
  return useQuery({
    queryKey: ['health'],
    queryFn: () => healthService.getHealth(),
  });
}
