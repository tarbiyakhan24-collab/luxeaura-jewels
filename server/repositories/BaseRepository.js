/**
 * Generic base repository – wraps Mongoose operations.
 * All model-specific repos extend this.
 */
export class BaseRepository {
  constructor(model) {
    this.model = model;
  }

  async findById(id, select = '') {
    return this.model.findById(id).select(select).lean();
  }

  async findOne(filter, select = '') {
    return this.model.findOne(filter).select(select).lean();
  }

  async find(filter = {}, options = {}) {
    const { select = '', sort = '-createdAt', limit = 20, skip = 0, populate } = options;
    let query = this.model.find(filter).select(select).sort(sort).limit(limit).skip(skip);
    if (populate) query = query.populate(populate);
    return query.lean();
  }

  async count(filter = {}) {
    return this.model.countDocuments(filter);
  }

  async create(data) {
    return this.model.create(data);
  }

  async updateById(id, update, options = { new: true, runValidators: true }) {
    return this.model.findByIdAndUpdate(id, update, options);
  }

  async updateOne(filter, update, options = { new: true }) {
    return this.model.findOneAndUpdate(filter, update, options);
  }

  async deleteById(id) {
    return this.model.findByIdAndDelete(id);
  }

  async paginate(filter = {}, page = 1, pageSize = 12, sort = '-createdAt', select = '', populate = null) {
    const skip  = (page - 1) * pageSize;
    const total = await this.count(filter);
    const pages = Math.ceil(total / pageSize);

    let query = this.model.find(filter).select(select).sort(sort).limit(pageSize).skip(skip);
    if (populate) query = query.populate(populate);
    const data = await query.lean();

    return { data, page: Number(page), pages, total };
  }
}
