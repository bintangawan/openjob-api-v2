const companyService = require('../services/company.service');
const cacheService = require('../services/cache.service');

class CompanyController {
  async createCompany(req, res, next) {
    try {
      const id = await companyService.createCompany(req.body, req.user ? req.user.id : null);
      // Invalidate company cache
      await cacheService.del(`companies:${id}`);
      res.status(201).json({ status: 'success', data: { id } });
    } catch (err) { next(err); }
  }

  async getCompanies(req, res, next) {
    try {
      const companies = await companyService.getCompanies();
      res.json({ status: 'success', data: { companies } });
    } catch (err) { next(err); }
  }

  async getCompanyById(req, res, next) {
    try {
      const { id } = req.params;

      // Check cache
      const cached = await cacheService.get(`companies:${id}`);
      if (cached) {
        res.set('X-Data-Source', 'cache');
        return res.json({ status: 'success', data: cached });
      }

      const company = await companyService.getCompanyById(id);
      await cacheService.set(`companies:${id}`, company);
      res.set('X-Data-Source', 'database');
      res.json({ status: 'success', data: company });
    } catch (err) { next(err); }
  }

  async updateCompany(req, res, next) {
    try {
      await companyService.updateCompany(req.params.id, req.body);
      // Invalidate cache
      await cacheService.del(`companies:${req.params.id}`);
      res.json({ status: 'success', message: 'Company diperbarui' });
    } catch (err) { next(err); }
  }

  async deleteCompany(req, res, next) {
    try {
      await companyService.deleteCompany(req.params.id);
      // Invalidate cache
      await cacheService.del(`companies:${req.params.id}`);
      res.json({ status: 'success', message: 'Company dihapus' });
    } catch (err) { next(err); }
  }
}
module.exports = new CompanyController();
