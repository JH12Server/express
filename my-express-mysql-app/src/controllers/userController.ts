export class UserController {
    private db: any;

    constructor(db: any) {
        this.db = db;
    }

    public async createUser(req: any, res: any) {
        const { name, email } = req.body;
        try {
            const result = await this.db.query('INSERT INTO users (name, email) VALUES (?, ?)', [name, email]);
            res.status(201).json({ id: result.insertId, name, email });
        } catch (error) {
            res.status(500).json({ message: 'Error creating user', error });
        }
    }

    public async getUsers(req: any, res: any) {
        try {
            const [users] = await this.db.query('SELECT * FROM users');
            res.status(200).json(users);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving users', error });
        }
    }

    public async getUserById(req: any, res: any) {
        const { id } = req.params;
        try {
            const [user] = await this.db.query('SELECT * FROM users WHERE id = ?', [id]);
            if (user.length === 0) {
                return res.status(404).json({ message: 'User not found' });
            }
            res.status(200).json(user[0]);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving user', error });
        }
    }
}