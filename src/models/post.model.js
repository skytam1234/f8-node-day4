const pool = require("../config/database");
const postsModel = {
    async getAll(offset = 0, limit = 10) {
        const [results] = await pool.query(
            "SELECT * FROM posts LIMIT ? OFFSET ? ",
            [limit, offset]
        );
        return results;
    },
    async count() {
        const [results] = await pool.query(
            "SELECT count(*) as count  FROM posts "
        );
        return results[0].count;
    },

    async getOne(id) {
        const [results] = await pool.query("SELECT * FROM posts WHERE id = ?", [
            id,
        ]);
        if (results.length > 0) {
            return results[0];
        }
        return null;
    },
    async del(id) {
        const query = `delete from posts  where id= ? `;
        const [results] = await pool.query(query, [id]);
        return `Deleted ${results.affectedRows} row`;
    },
};
module.exports = postsModel;
