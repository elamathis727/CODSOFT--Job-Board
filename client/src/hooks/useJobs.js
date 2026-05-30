import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { jobService } from '../services/jobService';

export const useJobs = (filters = {}) => {
  return useQuery({
    queryKey: ['jobs', filters],
    queryFn: () => jobService.getJobs(filters),
    keepPreviousData: true,
  });
};

export const useFeaturedJobs = () => {
  return useQuery({
    queryKey: ['featuredJobs'],
    queryFn: () => jobService.getFeaturedJobs(),
  });
};

export const useJobDetail = (id) => {
  return useQuery({
    queryKey: ['job', id],
    queryFn: () => jobService.getJobById(id),
    enabled: !!id,
  });
};
