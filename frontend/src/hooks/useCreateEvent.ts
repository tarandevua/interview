import { useMutation, useQueryClient } from '@tanstack/react-query';

import { createEvent, eventsQueryKey } from '@/api/events';

export function useCreateEvent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createEvent,
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: eventsQueryKey,
      }),
  });
}
