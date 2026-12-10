class ApiResponse {
  constructor(statusCode, data, message = "Success", success = "Successfull") {
    this.statusCode = statusCode;
    this.data = data;
    this.message = message;
    this.success = success;
  }
}

export { ApiResponse };
