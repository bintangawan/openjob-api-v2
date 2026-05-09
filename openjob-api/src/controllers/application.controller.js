const applicationService = require('../services/application.service');
const cacheService = require('../services/cache.service');
const { publishMessage } = require('../config/rabbitmq');

class ApplicationController {
  async createApplication(req, res, next) {
    try {
      const result = await applicationService.createApplication(req.user.id, req.body);

      // Invalidate application list caches
      await cacheService.del(`applications:user:${result.user_id}`);
      await cacheService.del(`applications:job:${result.job_id}`);

      // Publish to RabbitMQ (async, don't block response)
      publishMessage({ application_id: result.id }).catch((err) => {
        console.error('RabbitMQ publish error:', err.message);
      });

      res.status(201).json({ status: 'success', data: result });
    } catch (err) { next(err); }
  }

  async getApplications(req, res, next) {
    try {
      const applications = await applicationService.getApplications();
      res.json({ status: 'success', data: { applications } });
    } catch (err) { next(err); }
  }

  async getApplicationById(req, res, next) {
    try {
      const { id } = req.params;

      // Check cache
      const cached = await cacheService.get(`applications:${id}`);
      if (cached) {
        res.set('X-Data-Source', 'cache');
        return res.json({ status: 'success', data: cached });
      }

      const application = await applicationService.getApplicationById(id);
      await cacheService.set(`applications:${id}`, application);
      res.set('X-Data-Source', 'database');
      res.json({ status: 'success', data: application });
    } catch (err) { next(err); }
  }

  async getApplicationsByUser(req, res, next) {
    try {
      const { userId } = req.params;

      // Check cache
      const cached = await cacheService.get(`applications:user:${userId}`);
      if (cached) {
        res.set('X-Data-Source', 'cache');
        return res.json({ status: 'success', data: { applications: cached } });
      }

      const applications = await applicationService.getApplicationsByUser(userId);
      await cacheService.set(`applications:user:${userId}`, applications);
      res.set('X-Data-Source', 'database');
      res.json({ status: 'success', data: { applications } });
    } catch (err) { next(err); }
  }

  async getApplicationsByJob(req, res, next) {
    try {
      const { jobId } = req.params;

      // Check cache
      const cached = await cacheService.get(`applications:job:${jobId}`);
      if (cached) {
        res.set('X-Data-Source', 'cache');
        return res.json({ status: 'success', data: { applications: cached } });
      }

      const applications = await applicationService.getApplicationsByJob(jobId);
      await cacheService.set(`applications:job:${jobId}`, applications);
      res.set('X-Data-Source', 'database');
      res.json({ status: 'success', data: { applications } });
    } catch (err) { next(err); }
  }

  async updateApplication(req, res, next) {
    try {
      // Get application first for cache invalidation
      const app = await applicationService.getApplicationById(req.params.id);

      await applicationService.updateApplication(req.params.id, req.body);

      // Invalidate all related caches
      await cacheService.del(`applications:${req.params.id}`);
      await cacheService.del(`applications:user:${app.user_id}`);
      await cacheService.del(`applications:job:${app.job_id}`);

      res.json({ status: 'success', message: 'Application diperbarui' });
    } catch (err) { next(err); }
  }

  async deleteApplication(req, res, next) {
    try {
      // Get application first for cache invalidation
      let app;
      try {
        app = await applicationService.getApplicationById(req.params.id);
      } catch (e) {
        // if not found, just proceed to delete (will throw NotFoundError)
      }

      await applicationService.deleteApplication(req.params.id);

      // Invalidate all related caches
      if (app) {
        await cacheService.del(`applications:${req.params.id}`);
        await cacheService.del(`applications:user:${app.user_id}`);
        await cacheService.del(`applications:job:${app.job_id}`);
      }

      res.json({ status: 'success', message: 'Application dihapus' });
    } catch (err) { next(err); }
  }
}
module.exports = new ApplicationController();
