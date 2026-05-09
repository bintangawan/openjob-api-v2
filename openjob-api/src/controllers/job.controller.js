const jobService = require('../services/job.service');

class JobController {
  async getJobs(req, res, next) {
    try {
      const jobs = await jobService.getJobs(req.query);
      res.json({ status: 'success', data: { jobs } });
    } catch (err) { next(err); }
  }
  async getJobById(req, res, next) {
    try {
      const job = await jobService.getJobById(req.params.id);
      res.json({ status: 'success', data: job });
    } catch (err) { next(err); }
  }
  async getJobsByCompany(req, res, next) {
    try {
      const jobs = await jobService.getJobsByCompany(req.params.companyId);
      res.json({ status: 'success', data: { jobs } });
    } catch (err) { next(err); }
  }
  async getJobsByCategory(req, res, next) {
    try {
      const jobs = await jobService.getJobsByCategory(req.params.categoryId);
      res.json({ status: 'success', data: { jobs } });
    } catch (err) { next(err); }
  }
  async createJob(req, res, next) {
    try {
      const id = await jobService.createJob(req.body);
      res.status(201).json({ status: 'success', data: { id } });
    } catch (err) { next(err); }
  }
  async updateJob(req, res, next) {
    try {
      await jobService.updateJob(req.params.id, req.body);
      res.json({ status: 'success', message: 'Job diperbarui' });
    } catch (err) { next(err); }
  }
  async deleteJob(req, res, next) {
    try {
      await jobService.deleteJob(req.params.id);
      res.json({ status: 'success', message: 'Job dihapus' });
    } catch (err) { next(err); }
  }
}
module.exports = new JobController();
