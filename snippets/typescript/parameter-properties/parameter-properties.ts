class UserService {
  constructor(
    private readonly db: Database,
    private readonly logger: Logger,
    public readonly name: string = "UserService",
  ) {}

  async getUser(id: string) {
    this.logger.info(`Fetching user ${id}`);
    return this.db.query(`SELECT * FROM users WHERE id = $1`, [id]);
  }
}
