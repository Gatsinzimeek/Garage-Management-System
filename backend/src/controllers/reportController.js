import { getMonthlyJobSummary } from "../repositories/jobRepository.js";

export const monthlyJobsReportController = async (req, res, next) => {
  try {
    const year = parseInt(req.query.year, 10) || new Date().getFullYear();
    const month = parseInt(req.query.month, 10) || new Date().getMonth() + 1;

    const data = await getMonthlyJobSummary(year, month);

    res.json({
      year,
      month,
      ...data,
    });
  } catch (err) {
    next(err);
  }
};


