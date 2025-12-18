import {
  getJobs,
  getJobById,
  createJob,
  updateJobStatus,
} from "../repositories/jobRepository.js";

export const listJobs = () => getJobs();

export const getJob = (id) => getJobById(id);

export const createJobService = (data) => {
  if (!data.vehicleId || !data.description) {
    throw { status: 400, message: "Vehicle and description are required" };
  }
  return createJob(data);
};

export const updateJobStatusService = (id, status) =>
  updateJobStatus(id, status);


