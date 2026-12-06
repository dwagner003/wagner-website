import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchTrips, createTrip, updateTrip, deleteTrip } from '../services/trips';
import type { CampingTripInsert, CampingTripUpdate } from '../services/trips';

// Supabase RLS returns only past trips to the public and every trip to the admin, so the
// cache is keyed by admin state: signing in refetches instead of showing the public list.
export function useCampingTrips(isAdmin = false) {
  return useQuery({
    queryKey: ['camping-trips', isAdmin],
    queryFn: fetchTrips,
    staleTime: 1000 * 60 * 5,
  });
}

export function useCreateTrip() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (trip: CampingTripInsert) => createTrip(trip),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['camping-trips'] }),
  });
}

export function useUpdateTrip() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: CampingTripUpdate }) =>
      updateTrip(id, updates),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['camping-trips'] }),
  });
}

export function useDeleteTrip() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteTrip(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['camping-trips'] }),
  });
}
