const categoryService = require('../services/category.service');

class CategoryController {
  async getCategories(req, res, next) {
    try {
      const categories = await categoryService.getCategories();
      res.json({ status: 'success', data: { categories } });
    } catch (err) { next(err); }
  }
  async getCategoryById(req, res, next) {
    try {
      const category = await categoryService.getCategoryById(req.params.id);
      res.json({ status: 'success', data: category });
    } catch (err) { next(err); }
  }
  async createCategory(req, res, next) {
    try {
      const id = await categoryService.createCategory(req.body);
      res.status(201).json({ status: 'success', data: { id } });
    } catch (err) { next(err); }
  }
  async updateCategory(req, res, next) {
    try {
      await categoryService.updateCategory(req.params.id, req.body);
      res.json({ status: 'success', message: 'Category diperbarui' });
    } catch (err) { next(err); }
  }
  async deleteCategory(req, res, next) {
    try {
      await categoryService.deleteCategory(req.params.id);
      res.json({ status: 'success', message: 'Category dihapus' });
    } catch (err) { next(err); }
  }
}
module.exports = new CategoryController();
