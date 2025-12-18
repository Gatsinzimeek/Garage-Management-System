import {
  listJobs,
  getJob,
  createJobService,
  updateJobStatusService,
} from "../services/jobService.js";

export const getJobsController = async (req, res, next) => {
  try {
    const jobs = await listJobs();
    res.json(jobs);
  } catch (err) {
    next(err);
  }
};

export const getJobByIdController = async (req, res, next) => {
  try {
    const job = await getJob(req.params.id);
    if (!job) return res.status(404).json({ message: "Not found" });
    res.json(job);
  } catch (err) {
    next(err);
  }
};

export const createJobController = async (req, res, next) => {
  try {
    const job = await createJobService(req.body);
    res.status(201).json(job);
  } catch (err) {
    next(err);
  }
};

export const updateJobStatusController = async (req, res, next) => {
  try {
    const job = await updateJobStatusService(req.params.id, req.body.status);
    res.json(job);
  } catch (err) {
    next(err);
  }
};


