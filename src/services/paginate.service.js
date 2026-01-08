class PaginationService {
    async apply(service) {
        service.pagination = async (page = 1, limit = 20) => {
            if (limit > 500) limit = 500;
            const offset = (page - 1) * limit;
            const rows = await service.model.findAll(offset, limit);
            const count = await service.model.count();
            const pagination = {
                current_page: page,
                total: count,
                per_page: limit,
            };
            if (rows.length > 0) {
                pagination.from = offset + 1;
                pagination.to = offset + rows.length;
            }
            return { rows: rows, pagination };
        };
    }
}
module.exports = new PaginationService();
