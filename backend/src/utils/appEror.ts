class AppError extends Error {
  statusCode: number;

  constructor(messege: string, statusCode: number) {
    super(messege);

    this.statusCode = statusCode;
    this.name = 'AppError';
  }
}

export default AppError;
