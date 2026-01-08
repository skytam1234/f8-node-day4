const pool = require("../config/database");
const postsModel = {
    async findAll(offset = 0, limit = 10) {
        const [rows] = await pool.query(
            "SELECT * FROM posts LIMIT ? OFFSET ? ",
            [limit, offset]
        );
        return rows;
    },
    async count() {
        const [rows] = await pool.query(
            "SELECT count(*) as count  FROM posts "
        );
        return rows[0].count;
    },

    async findOne(id) {
        const [rows] = await pool.query("SELECT * FROM posts WHERE id = ?", [
            id,
        ]);
        return rows[0];
    },
    async findByUser_id(user_id) {
        const [rows] = await pool.query(
            "SELECT * FROM posts WHERE user_id = ?",
            [user_id]
        );
        return rows;
    },
    async create(data) {
        const fields = Object.keys(data) || [];
        const values = Object.values(data) || [];
        const fieldsStr = fields.join(" , ");
        const valuesStr = fields.map(() => " ? ").join(",");
        const query = `insert into posts (${fieldsStr}) values ( ${valuesStr})`;
        const [results] = await pool.execute(query, values);
        if (!results.insertId) {
            return null;
        }
        const post = await this.findOne(results.insertId);
        return post;
    },
    async destroy(id) {
        const query = `delete from posts  where id= ? `;
        const [results] = await pool.query(query, [id]);
        return `Deleted ${results.affectedRows} row`;
    },
};
module.exports = postsModel;
