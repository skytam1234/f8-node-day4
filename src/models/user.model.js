const pool = require("../config/database");
const usersModel = {
    async findAll(offset = 0, limit = 10) {
        const [rows] = await pool.query(
            "SELECT * FROM users LIMIT ? OFFSET ? ",
            [limit, offset]
        );
        return rows;
    },
    async count() {
        const [rows] = await pool.query(
            "SELECT count(*) as count  FROM users "
        );
        return rows[0].count;
    },

    async findOne(id) {
        const [rows] = await pool.query("SELECT * FROM users WHERE id = ?", [
            id,
        ]);
        return rows[0];
    },
    async create(data) {
        const fields = Object.keys(data) || [];
        const values = Object.values(data) || [];
        const fieldsStr = fields.join(" , ");
        const valuesStr = fields.map(() => " ? ").join(",");
        const query = `insert into users (${fieldsStr}) values ( ${valuesStr})`;
        const [results] = await pool.execute(query, values);
        if (!results.insertId) {
            return null;
        }
        const user = await this.findOne(results.insertId);
        return user;
    },
    async destroy(id) {
        const query = `delete from users  where id= ? `;
        const [results] = await pool.query(query, [id]);
        return `Deleted ${results.affectedRows} row`;
    },
};
module.exports = usersModel;
